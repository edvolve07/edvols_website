import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { PLANS } from "@/lib/constants"
import { checkoutSchema, validateWithSchema } from "@/lib/validation"
import { createPaymentOrder } from "@/lib/payments"
import { enforceRateLimit } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  const rateLimitResponse = enforceRateLimit(request, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
    keyPrefix: "checkout",
  })
  if (rateLimitResponse) return rateLimitResponse

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const validation = validateWithSchema(checkoutSchema, body)
  if (!validation.success) return validation.response
  const { type, planId, userDetails, gateway } = validation.data

  try {
    await connectDB()

    const plan = PLANS.find((p) => p.id === planId)
    if (!plan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 })
    }

    const resolvedGateway = gateway ?? "razorpay"

    if (type !== "purchase") {
      return NextResponse.json(
        { error: "Use /api/upgrade or /api/renew for existing subscriptions" },
        { status: 400 }
      )
    }

    if (!userDetails) {
      return NextResponse.json({ error: "userDetails are required for a new purchase" }, { status: 400 })
    }

    const existingUser = await User.findOne({ email: userDetails.email })
    if (existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    const order = await createPaymentOrder({
      gateway: resolvedGateway,
      type: "purchase",
      planId: plan.id,
      planName: plan.name,
      amount: plan.price,
      durationDays: plan.duration,
      userDetails,
    })

    return NextResponse.json({
      success: true,
      orderRef: order.orderRef,
      gateway: order.gateway,
      gatewayOrderId: order.gatewayOrderId,
      amountDue: plan.price,
      checkoutUrl: order.checkoutUrl,
      keyId: order.keyId,
    })
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: number }).code === 11000
    ) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }
    console.error("Checkout error:", error)
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 })
  }
}
