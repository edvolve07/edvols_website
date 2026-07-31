import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { Subscription } from "@/models/Subscription"
import { User } from "@/models/User"
import { requireAuth } from "@/lib/auth"
import { PLANS } from "@/lib/constants"
import { upgradeSchema, gatewaySchema, validateWithSchema } from "@/lib/validation"
import { createPaymentOrder } from "@/lib/payments"

export async function POST(request: NextRequest) {
  const auth = requireAuth(request)
  if (auth.response) return auth.response

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const validation = validateWithSchema(upgradeSchema, body)
  if (!validation.success) return validation.response
  const { newPlanId } = validation.data

  const gatewayResult = gatewaySchema.safeParse((body as { gateway?: unknown }).gateway)
  const gateway = gatewayResult.success ? gatewayResult.data : "razorpay"

  try {
    await connectDB()

    const user = await User.findById(auth.payload.userId)
    if (!user || !user.subscriptionId) {
      return NextResponse.json({ error: "No active subscription" }, { status: 400 })
    }

    const currentSub = await Subscription.findById(user.subscriptionId)
    if (!currentSub || currentSub.status !== "active") {
      return NextResponse.json({ error: "No active subscription" }, { status: 400 })
    }

    const newPlan = PLANS.find((p) => p.id === newPlanId)
    const currentPlan = PLANS.find((p) => p.id === currentSub.planId)
    if (!newPlan || !currentPlan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 })
    }

    if (newPlan.price <= currentPlan.price) {
      return NextResponse.json({ error: "New plan must cost more" }, { status: 400 })
    }

    // Calculate remaining value of current plan
    const totalDuration = currentPlan.duration
    const elapsed = Math.floor(
      (Date.now() - new Date(currentSub.startDate).getTime()) / (1000 * 60 * 60 * 24)
    )
    const remaining = Math.max(0, totalDuration - elapsed)
    const remainingValue = (currentPlan.price / totalDuration) * remaining

    // Only pay the difference
    const amountDue = Math.round(Math.max(0, newPlan.price - remainingValue))

    // This endpoint ONLY creates a pending upgrade intent + a gateway order.
    // The plan change itself is applied by the verified payment webhook,
    // keyed by the order reference. Never mutate the plan here.
    const order = await createPaymentOrder({
      gateway,
      type: "upgrade",
      planId: newPlan.id,
      planName: newPlan.name,
      amount: amountDue,
      durationDays: newPlan.duration,
      userId: user._id.toString(),
    })

    return NextResponse.json({
      success: true,
      message: "Upgrade order created. Complete payment to apply the upgrade.",
      orderRef: order.orderRef,
      gateway: order.gateway,
      gatewayOrderId: order.gatewayOrderId,
      amountDue,
      checkoutUrl: order.checkoutUrl,
      keyId: order.keyId,
    })
  } catch (error) {
    console.error("Upgrade error:", error)
    return NextResponse.json({ error: "Upgrade failed" }, { status: 500 })
  }
}
