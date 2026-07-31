import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { Subscription } from "@/models/Subscription"
import { Transaction } from "@/models/Transaction"
import { Invoice } from "@/models/Invoice"
import { PaymentIntent, IPaymentIntentDocument } from "@/models/PaymentIntent"
import { PLANS } from "@/lib/constants"
import { verifyWebhookSignature, HttpError } from "@/lib/payments"
import {
  generateTempPassword,
  generateUsername,
  generateInvoiceNumber,
  hashPassword,
} from "@/lib/auth"
import { sendEmail, getWelcomeEmail, getInvoiceEmail } from "@/lib/email"
import { SITE_URL } from "@/lib/site"
import type { PaymentIntentType } from "@/models/PaymentIntent"

function findPlan(planId: string) {
  const plan = PLANS.find((p) => p.id === planId)
  if (!plan) throw new HttpError(400, "Invalid plan")
  return plan
}

async function handlePurchase(intent: IPaymentIntentDocument, gatewayPaymentId: string) {
  if (!intent.userDetails) {
    throw new HttpError(400, "Missing user details for purchase")
  }
  const { name, email, phone, institutionName, gstNumber } = intent.userDetails

  // Users who paid through a verified gateway channel skip email verification.
  // This is intentional: the payment itself is proof of identity intent.
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    throw new HttpError(409, "Email already registered")
  }

  const plan = findPlan(intent.planId)
  const tempPassword = generateTempPassword()
  const username = generateUsername(email)
  const hashedPassword = await hashPassword(tempPassword)

  const user = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    role: "student",
    institutionName,
    gstNumber,
    isVerified: true,
  })

  const startDate = new Date()
  const expiryDate = new Date(startDate)
  expiryDate.setDate(expiryDate.getDate() + intent.durationDays)

  const subscription = await Subscription.create({
    userId: user._id,
    planId: plan.id,
    planName: plan.name,
    startDate,
    expiryDate,
    status: "active",
    autoRenew: false,
    paymentId: gatewayPaymentId,
    amount: plan.price,
  })

  user.subscriptionId = subscription._id
  await user.save()

  const transaction = await Transaction.create({
    userId: user._id,
    subscriptionId: subscription._id,
    amount: intent.amount,
    currency: intent.currency,
    status: "success",
    paymentMethod: "online",
    paymentGateway: intent.gateway,
    gatewayPaymentId,
    description: `${plan.name} Subscription`,
  })

  const invoiceNumber = generateInvoiceNumber()
  await Invoice.create({
    invoiceNumber,
    userId: user._id,
    subscriptionId: subscription._id,
    transactionId: transaction._id,
    amount: intent.amount,
    totalAmount: intent.amount,
    status: "paid",
    dueDate: expiryDate,
    paidAt: new Date(),
  })

  await sendEmail({
    to: user.email,
    subject: "Welcome to EDVOLS - Your Account Credentials",
    html: getWelcomeEmail({
      name: user.name,
      username,
      password: tempPassword,
      planName: plan.name,
      expiryDate: expiryDate.toLocaleDateString("en-IN"),
      loginUrl: `${SITE_URL}/login`,
    }),
  })

  await sendEmail({
    to: user.email,
    subject: `Invoice #${invoiceNumber} - EDVOLS Payment Confirmed`,
    html: getInvoiceEmail({
      name: user.name,
      invoiceNumber,
      planName: plan.name,
      amount: intent.amount.toLocaleString("en-IN"),
      date: new Date().toLocaleDateString("en-IN"),
    }),
  })

  return { plan, expiryDate }
}

async function handleUpgrade(intent: IPaymentIntentDocument, gatewayPaymentId: string) {
  if (!intent.userId) {
    throw new HttpError(400, "Missing user for upgrade")
  }

  const user = await User.findById(intent.userId)
  if (!user || !user.subscriptionId) {
    throw new HttpError(400, "No active subscription to upgrade")
  }

  const currentSub = await Subscription.findById(user.subscriptionId)
  if (!currentSub || currentSub.status !== "active") {
    throw new HttpError(400, "No active subscription to upgrade")
  }

  const plan = findPlan(intent.planId)
  const newExpiry = new Date()
  newExpiry.setDate(newExpiry.getDate() + intent.durationDays)

  currentSub.planId = plan.id
  currentSub.planName = plan.name
  currentSub.expiryDate = newExpiry
  currentSub.amount = plan.price
  await currentSub.save()

  const transaction = await Transaction.create({
    userId: user._id,
    subscriptionId: currentSub._id,
    amount: intent.amount,
    currency: intent.currency,
    status: "success",
    paymentMethod: "online",
    paymentGateway: intent.gateway,
    gatewayPaymentId,
    description: `Upgrade to ${plan.name}`,
  })

  const invoiceNumber = generateInvoiceNumber()
  await Invoice.create({
    invoiceNumber,
    userId: user._id,
    subscriptionId: currentSub._id,
    transactionId: transaction._id,
    amount: intent.amount,
    totalAmount: intent.amount,
    status: "paid",
    dueDate: newExpiry,
    paidAt: new Date(),
  })

  await sendEmail({
    to: user.email,
    subject: `Invoice #${invoiceNumber} - EDVOLS Upgrade Confirmed`,
    html: getInvoiceEmail({
      name: user.name,
      invoiceNumber,
      planName: plan.name,
      amount: intent.amount.toLocaleString("en-IN"),
      date: new Date().toLocaleDateString("en-IN"),
    }),
  })

  return { plan, expiryDate: newExpiry }
}

async function handleRenew(intent: IPaymentIntentDocument, gatewayPaymentId: string) {
  if (!intent.userId) {
    throw new HttpError(400, "Missing user for renewal")
  }

  const user = await User.findById(intent.userId)
  if (!user) {
    throw new HttpError(404, "User not found")
  }

  const plan = findPlan(intent.planId)

  let subscription = user.subscriptionId
    ? await Subscription.findById(user.subscriptionId)
    : null

  if (!subscription || subscription.status !== "active") {
    const startDate = new Date()
    const expiryDate = new Date(startDate)
    expiryDate.setDate(expiryDate.getDate() + intent.durationDays)

    subscription = await Subscription.create({
      userId: user._id,
      planId: plan.id,
      planName: plan.name,
      startDate,
      expiryDate,
      status: "active",
      autoRenew: false,
      paymentId: gatewayPaymentId,
      amount: intent.amount,
    })

    user.subscriptionId = subscription._id
    await user.save()
  } else {
    const baseDate = new Date(subscription.expiryDate) > new Date()
      ? new Date(subscription.expiryDate)
      : new Date()
    const newExpiry = new Date(baseDate)
    newExpiry.setDate(newExpiry.getDate() + intent.durationDays)

    subscription.expiryDate = newExpiry
    subscription.amount += intent.amount
    await subscription.save()
  }

  const transaction = await Transaction.create({
    userId: user._id,
    subscriptionId: subscription._id,
    amount: intent.amount,
    currency: intent.currency,
    status: "success",
    paymentMethod: "online",
    paymentGateway: intent.gateway,
    gatewayPaymentId,
    description: `Renewal - ${plan.name}`,
  })

  const invoiceNumber = generateInvoiceNumber()
  await Invoice.create({
    invoiceNumber,
    userId: user._id,
    subscriptionId: subscription._id,
    transactionId: transaction._id,
    amount: intent.amount,
    totalAmount: intent.amount,
    status: "paid",
    dueDate: subscription.expiryDate,
    paidAt: new Date(),
  })

  await sendEmail({
    to: user.email,
    subject: `Invoice #${invoiceNumber} - EDVOLS Renewal Confirmed`,
    html: getInvoiceEmail({
      name: user.name,
      invoiceNumber,
      planName: plan.name,
      amount: intent.amount.toLocaleString("en-IN"),
      date: new Date().toLocaleDateString("en-IN"),
    }),
  })

  return { plan, expiryDate: subscription.expiryDate }
}

const HANDLERS: Record<PaymentIntentType, typeof handlePurchase> = {
  purchase: handlePurchase,
  upgrade: handleUpgrade,
  renew: handleRenew,
}

export async function POST(request: NextRequest) {
  try {
    const verified = await verifyWebhookSignature(request)
    await connectDB()

    const intent = verified.orderRef
      ? await PaymentIntent.findOne({ orderRef: verified.orderRef })
      : null
    const intentByOrder: IPaymentIntentDocument | null =
      intent ?? (verified.gatewayOrderId
        ? await PaymentIntent.findOne({ gatewayOrderId: verified.gatewayOrderId })
        : null)

    if (!intentByOrder) {
      return NextResponse.json({ error: "Payment intent not found" }, { status: 400 })
    }

    // Idempotency: gateways retry webhooks; never double-apply a payment.
    if (intentByOrder.status === "paid") {
      return NextResponse.json({ success: true, idempotent: true })
    }

    if (intentByOrder.status !== "pending") {
      return NextResponse.json({ error: "Payment intent is not payable" }, { status: 400 })
    }

    if (Math.round(verified.amountPaid) !== Math.round(intentByOrder.amount)) {
      return NextResponse.json(
        { error: "Paid amount does not match the order amount" },
        { status: 400 }
      )
    }

    const handler = HANDLERS[intentByOrder.type]
    const result = await handler(intentByOrder, verified.gatewayPaymentId)

    intentByOrder.status = "paid"
    intentByOrder.gatewayPaymentId = verified.gatewayPaymentId
    intentByOrder.gatewayOrderId = verified.gatewayOrderId ?? intentByOrder.gatewayOrderId
    intentByOrder.paidAt = new Date()
    await intentByOrder.save()

    return NextResponse.json({
      success: true,
      type: intentByOrder.type,
      plan: result.plan.name,
      expiryDate: result.expiryDate,
    })
  } catch (error) {
    if (error instanceof HttpError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }
    // Duplicate email may surface as a Mongo duplicate-key error.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: number }).code === 11000
    ) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }
    console.error("Payment webhook error:", error)
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}
