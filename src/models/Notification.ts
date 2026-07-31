import mongoose, { Schema, Document } from "mongoose"

export interface INotificationDocument extends Document {
  userId: mongoose.Types.ObjectId
  type: "interview_reminder" | "achievement" | "level_unlock" | "subscription" | "streak" | "weekly_report" | "system" | "placement_drive" | "faculty_message"
  title: string
  message: string
  data?: Record<string, unknown>
  read: boolean
  readAt?: Date
  actionUrl?: string
  priority: "low" | "medium" | "high" | "urgent"
  expiresAt?: Date
  createdAt: Date
  updatedAt: Date
}

const NotificationSchema = new Schema<INotificationDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: [
        "interview_reminder",
        "achievement",
        "level_unlock",
        "subscription",
        "streak",
        "weekly_report",
        "system",
        "placement_drive",
        "faculty_message",
      ],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    data: { type: Schema.Types.Mixed },
    read: { type: Boolean, default: false },
    readAt: { type: Date },
    actionUrl: { type: String },
    priority: { type: String, enum: ["low", "medium", "high", "urgent"], default: "medium" },
    expiresAt: { type: Date },
  },
  { timestamps: true }
)

NotificationSchema.index({ userId: 1, read: 1, createdAt: -1 })
NotificationSchema.index({ userId: 1, type: 1 })
NotificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const Notification =
  mongoose.models.Notification ||
  mongoose.model<INotificationDocument>("Notification", NotificationSchema)
