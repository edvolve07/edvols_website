import mongoose, { Schema, Document } from "mongoose"

export interface ITicketMessage {
  senderId: mongoose.Types.ObjectId
  senderRole: "user" | "support" | "admin"
  message: string
  attachments?: string[]
  createdAt: Date
}

export interface ISupportTicketDocument extends Document {
  userId: mongoose.Types.ObjectId
  ticketNumber: string
  subject: string
  description: string
  category: "technical" | "billing" | "account" | "feature_request" | "bug_report" | "general"
  priority: "low" | "medium" | "high" | "urgent"
  status: "open" | "in_progress" | "waiting_for_user" | "resolved" | "closed"
  assignedTo?: mongoose.Types.ObjectId
  messages: ITicketMessage[]
  tags?: string[]
  relatedInterviewId?: mongoose.Types.ObjectId
  resolvedAt?: Date
  closedAt?: Date
  satisfactionRating?: number
  feedback?: string
  createdAt: Date
  updatedAt: Date
}

const SupportTicketSchema = new Schema<ISupportTicketDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    ticketNumber: { type: String, required: true, unique: true },
    subject: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["technical", "billing", "account", "feature_request", "bug_report", "general"],
      required: true,
    },
    priority: { type: String, enum: ["low", "medium", "high", "urgent"], default: "medium" },
    status: {
      type: String,
      enum: ["open", "in_progress", "waiting_for_user", "resolved", "closed"],
      default: "open",
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    messages: [
      {
        senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        senderRole: { type: String, enum: ["user", "support", "admin"], required: true },
        message: { type: String, required: true },
        attachments: [{ type: String }],
        createdAt: { type: Date, default: Date.now },
      },
    ],
    tags: [{ type: String }],
    relatedInterviewId: { type: Schema.Types.ObjectId, ref: "InterviewSession" },
    resolvedAt: { type: Date },
    closedAt: { type: Date },
    satisfactionRating: { type: Number, min: 1, max: 5 },
    feedback: { type: String },
  },
  { timestamps: true }
)

SupportTicketSchema.index({ userId: 1, createdAt: -1 })
SupportTicketSchema.index({ ticketNumber: 1 })
SupportTicketSchema.index({ status: 1, priority: 1 })
SupportTicketSchema.index({ assignedTo: 1, status: 1 })

export const SupportTicket =
  mongoose.models.SupportTicket ||
  mongoose.model<ISupportTicketDocument>("SupportTicket", SupportTicketSchema)
