import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { requireAuth } from "@/lib/auth"
import { PLANS } from "@/lib/constants"
import { renewSchema, gatewaySchema, validateWithSchema } from "@/lib/validation"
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

  const validation = validateWithSchema(renewSchema, body)
  if (!validation.success) return validation.response
  const { planId } = validation.data

  const gatewayResult = gatewaySchema.safeParse((body as { gateway?: unknown }).gateway)
  const gateway = gatewayResult.success ? gatewayResult.data : "razorpay"

  try {
    await connectDB()

    const user = await User.findById(auth.payload.userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const plan = PLANS.find((p) => p.id === planId)
    if (!plan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 })
    }

    // This endpoint ONLY creates a pending renewal intent + a gateway order.
    // The expiry extension is applied by the verified payment webhook,
    // keyed by the order reference. Never extend the plan here.
    const order = await createPaymentOrder({
      gateway,
      type: "renew",
      planId: plan.id,
      planName: plan.name,
      amount: plan.price,
      durationDays: plan.duration,
      userId: user._id.toString(),
    })

    return NextResponse.json({
      success: true,
      message: "Renewal order created. Complete payment to extend your subscription.",
      orderRef: order.orderRef,
      gateway: order.gateway,
      gatewayOrderId: order.gatewayOrderId,
      amountDue: plan.price,
      checkoutUrl: order.checkoutUrl,
      keyId: order.keyId,
    })
  } catch (error) {
    console.error("Renew error:", error)
    return NextResponse.json({ error: "Renewal failed" }, { status: 500 })
  }
}
