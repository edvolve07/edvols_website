import crypto from "crypto"
import mongoose from "mongoose"
import Razorpay from "razorpay"
import Stripe from "stripe"
import { connectDB } from "@/lib/db"
import { PaymentIntent } from "@/models/PaymentIntent"
import { SITE_URL } from "@/lib/site"
import type { UserDetailsInput } from "@/lib/validation"

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
  }
}

export function generateOrderRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = crypto.randomBytes(3).toString("hex").toUpperCase()
  return `EDV${timestamp}${random}`
}

export type Gateway = "razorpay" | "stripe"

export interface GatewayOrder {
  gateway: Gateway
  gatewayOrderId: string
  checkoutUrl?: string
  keyId?: string
}

export interface CreateGatewayOrderParams {
  gateway: Gateway
  orderRef: string
  amount: number // INR rupees
  planName: string
  metadata: Record<string, string>
}

export async function createGatewayOrder(
  params: CreateGatewayOrderParams
): Promise<GatewayOrder> {  if (params.gateway === "razorpay") {
    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keyId || !keySecret) {
      throw new HttpError(500, "Razorpay credentials are not configured")
    }
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret })
    const order = await razorpay.orders.create({
      amount: Math.round(params.amount * 100),
      currency: "INR",
      receipt: params.orderRef,
      notes: params.metadata,
    })
    return { gateway: "razorpay", gatewayOrderId: order.id, keyId }
  }

  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) {
    throw new HttpError(500, "Stripe credentials are not configured")
  }
  const stripe = new Stripe(secretKey)
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "inr",
          product_data: { name: params.planName },
          unit_amount: Math.round(params.amount * 100),
        },
      },
    ],
    metadata: { ...params.metadata, orderRef: params.orderRef },
    success_url: `${SITE_URL}/success?order=${params.orderRef}`,
    cancel_url: `${SITE_URL}/checkout?cancelled=1`,
  })
  return { gateway: "stripe", gatewayOrderId: session.id, checkoutUrl: session.url ?? undefined }
}

export interface VerifiedWebhook {
  gateway: Gateway
  orderRef: string | null
  gatewayOrderId: string | null
  gatewayPaymentId: string
  amountPaid: number
}

export async function verifyWebhookSignature(request: Request): Promise<VerifiedWebhook> {
  const raw = await request.text()
  const razorpaySignature = request.headers.get("x-razorpay-signature")
  const stripeSignature = request.headers.get("stripe-signature")

  if (razorpaySignature) {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET
    if (!secret) {
      throw new HttpError(400, "RAZORPAY_WEBHOOK_SECRET is not configured")
    }
    const expected = crypto.createHmac("sha256", secret).update(raw).digest("hex")
    const given = Buffer.from(razorpaySignature, "hex")
    const expectedBuffer = Buffer.from(expected, "hex")
    if (given.length !== expectedBuffer.length || !crypto.timingSafeEqual(given, expectedBuffer)) {
      throw new HttpError(400, "Invalid Razorpay signature")
    }

    const body = JSON.parse(raw)
    const entity = body?.payload?.payment?.entity
    if (!entity) {
      throw new HttpError(400, "Invalid webhook payload")
    }
    if (entity.status !== "captured") {
      throw new HttpError(400, "Payment not captured")
    }
    return {
      gateway: "razorpay",
      orderRef: entity.notes?.orderRef ?? null,
      gatewayOrderId: entity.order_id ?? null,
      gatewayPaymentId: entity.id,
      amountPaid: entity.amount / 100,
    }
  }

  if (stripeSignature) {
    const secret = process.env.STRIPE_WEBHOOK_SECRET
    const secretKey = process.env.STRIPE_SECRET_KEY
    if (!secret || !secretKey) {
      throw new HttpError(
        400,
        !secret ? "STRIPE_WEBHOOK_SECRET is not configured" : "STRIPE_SECRET_KEY is not configured"
      )
    }
    const stripe = new Stripe(secretKey)
    let event: Stripe.Event
    try {
      event = stripe.webhooks.constructEvent(raw, stripeSignature, secret)
    } catch {
      throw new HttpError(400, "Invalid Stripe signature")
    }

    if (
      event.type !== "checkout.session.completed" &&
      event.type !== "payment_intent.succeeded"
    ) {
      throw new HttpError(400, `Unhandled Stripe event type: ${event.type}`)
    }

    const object = event.data.object as {
      id: string
      metadata?: Record<string, string>
      payment_status?: string
      payment_intent?: string | { id: string } | null
      amount_total?: number
    }

    if (event.type === "checkout.session.completed" && object.payment_status !== "paid") {
      throw new HttpError(400, "Payment not completed")
    }

    const paymentIntentId =
      typeof object.payment_intent === "string"
        ? object.payment_intent
        : (object.payment_intent?.id ?? object.id)

    return {
      gateway: "stripe",
      orderRef: object.metadata?.orderRef ?? null,
      gatewayOrderId: object.id,
      gatewayPaymentId: paymentIntentId,
      amountPaid: object.amount_total ? object.amount_total / 100 : 0,
    }
  }

  throw new HttpError(400, "No webhook signature provided")
}

export interface CreatePaymentOrderParams {
  gateway: Gateway
  type: "purchase" | "upgrade" | "renew"
  planId: string
  planName: string
  amount: number
  durationDays: number
  userId?: string
  userDetails?: UserDetailsInput
}

export interface PaymentOrder {
  orderRef: string
  intentId: string
  gateway: Gateway
  gatewayOrderId: string
  checkoutUrl?: string
  keyId?: string
}

export async function createPaymentOrder(
  params: CreatePaymentOrderParams
): Promise<PaymentOrder> {
  await connectDB()
  const orderRef = generateOrderRef()

  const intent = await PaymentIntent.create({
    orderRef,
    gateway: params.gateway,
    type: params.type,
    planId: params.planId,
    durationDays: params.durationDays,
    amount: params.amount,
    currency: "INR",
    userId: params.userId ? new mongoose.Types.ObjectId(params.userId) : undefined,
    userDetails: params.userDetails,
  })

  try {
    const gatewayOrder = await createGatewayOrder({
      gateway: params.gateway,
      orderRef,
      amount: params.amount,
      planName: params.planName,
      metadata: { orderRef, planId: params.planId, type: params.type },
    })

    intent.gatewayOrderId = gatewayOrder.gatewayOrderId
    await intent.save()

    return {
      orderRef,
      intentId: intent._id.toString(),
      ...gatewayOrder,
    }
  } catch (error) {
    // If the gateway never issued an order, don't leave a dangling pending intent.
    await PaymentIntent.findByIdAndDelete(intent._id)
    throw error
  }
}
