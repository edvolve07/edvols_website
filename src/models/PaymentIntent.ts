import mongoose, { Schema, Document } from "mongoose"

export type PaymentIntentType = "purchase" | "upgrade" | "renew"
export type PaymentIntentStatus = "pending" | "paid" | "failed" | "expired"

export interface IPaymentIntentDocument extends Document {
  orderRef: string
  gateway: "razorpay" | "stripe"
  gatewayOrderId?: string
  gatewayPaymentId?: string
  type: PaymentIntentType
  status: PaymentIntentStatus
  amount: number
  currency: string
  planId: string
  durationDays: number
  userId?: mongoose.Types.ObjectId
  userDetails?: {
    name: string
    email: string
    phone: string
    institutionName?: string
    gstNumber?: string
  }
  paidAt?: Date
  createdAt: Date
  updatedAt: Date
}

const PaymentIntentSchema = new Schema<IPaymentIntentDocument>(
  {
    orderRef: { type: String, required: true, unique: true },
    gateway: { type: String, enum: ["razorpay", "stripe"], required: true },
    gatewayOrderId: { type: String },
    gatewayPaymentId: { type: String },
    type: { type: String, enum: ["purchase", "upgrade", "renew"], required: true },
    status: {
      type: String,
      enum: ["pending", "paid", "failed", "expired"],
      default: "pending",
    },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    planId: { type: String, required: true },
    durationDays: { type: Number, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    userDetails: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
      institutionName: { type: String },
      gstNumber: { type: String },
    },
    paidAt: { type: Date },
  },
  { timestamps: true }
)

PaymentIntentSchema.index({ orderRef: 1 }, { unique: true })
PaymentIntentSchema.index({ gatewayOrderId: 1 })
PaymentIntentSchema.index({ status: 1 })

export const PaymentIntent =
  mongoose.models.PaymentIntent ||
  mongoose.model<IPaymentIntentDocument>("PaymentIntent", PaymentIntentSchema)
