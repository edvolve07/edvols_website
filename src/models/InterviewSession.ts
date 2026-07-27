import mongoose, { Schema, Document } from "mongoose"

export interface IQuestionResponse {
  questionId: string
  question: string
  userAnswer: string
  aiFeedback?: string
  score: number
  maxScore: number
  timeTaken: number
  category: "hr" | "technical" | "behavioral" | "domain" | "system_design" | "leadership" | "stress"
  skillsAssessed?: string[]
}

export interface IInterviewFeedback {
  overallScore: number
  technicalScore: number
  communicationScore: number
  confidenceScore: number
  bodyLanguageScore?: number
  strengths: string[]
  improvements: string[]
  detailedFeedback: string
  recommendedPractice?: string[]
}

export interface IInterviewSessionDocument extends Document {
  userId: mongoose.Types.ObjectId
  interviewType: "hr" | "technical" | "behavioral" | "domain" | "system_design" | "leadership" | "stress" | "final_placement"
  level: 1 | 2 | 3 | 4 | 5 | 6
  companySpecific?: string
  roleTargeted?: string
  status: "scheduled" | "in_progress" | "completed" | "cancelled" | "timeout"
  startedAt?: Date
  completedAt?: Date
  duration: number
  questions: IQuestionResponse[]
  feedback?: IInterviewFeedback
  resumeUsed?: mongoose.Types.ObjectId
  recordingUrl?: string
  transcriptUrl?: string
  metadata: {
    difficulty: "easy" | "medium" | "hard" | "adaptive"
    isRetake: boolean
    originalSessionId?: mongoose.Types.ObjectId
    deviceType?: "desktop" | "tablet" | "mobile"
    browser?: string
  }
  xpEarned: number
  badgesEarned?: string[]
  createdAt: Date
  updatedAt: Date
}

const InterviewSessionSchema = new Schema<IInterviewSessionDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    interviewType: {
      type: String,
      enum: ["hr", "technical", "behavioral", "domain", "system_design", "leadership", "stress", "final_placement"],
      required: true,
    },
    level: { type: Number, enum: [1, 2, 3, 4, 5, 6], required: true },
    companySpecific: { type: String },
    roleTargeted: { type: String },
    status: {
      type: String,
      enum: ["scheduled", "in_progress", "completed", "cancelled", "timeout"],
      default: "scheduled",
    },
    startedAt: { type: Date },
    completedAt: { type: Date },
    duration: { type: Number, default: 0 },
    questions: [
      {
        questionId: { type: String, required: true },
        question: { type: String, required: true },
        userAnswer: { type: String },
        aiFeedback: { type: String },
        score: { type: Number, default: 0 },
        maxScore: { type: Number, default: 10 },
        timeTaken: { type: Number, default: 0 },
        category: {
          type: String,
          enum: ["hr", "technical", "behavioral", "domain", "system_design", "leadership", "stress"],
        },
        skillsAssessed: [{ type: String }],
      },
    ],
    feedback: {
      overallScore: { type: Number },
      technicalScore: { type: Number },
      communicationScore: { type: Number },
      confidenceScore: { type: Number },
      bodyLanguageScore: { type: Number },
      strengths: [{ type: String }],
      improvements: [{ type: String }],
      detailedFeedback: { type: String },
      recommendedPractice: [{ type: String }],
    },
    resumeUsed: { type: Schema.Types.ObjectId, ref: "Resume" },
    recordingUrl: { type: String },
    transcriptUrl: { type: String },
    metadata: {
      difficulty: { type: String, enum: ["easy", "medium", "hard", "adaptive"], default: "medium" },
      isRetake: { type: Boolean, default: false },
      originalSessionId: { type: Schema.Types.ObjectId, ref: "InterviewSession" },
      deviceType: { type: String, enum: ["desktop", "tablet", "mobile"] },
      browser: { type: String },
    },
    xpEarned: { type: Number, default: 0 },
    badgesEarned: [{ type: String }],
  },
  { timestamps: true }
)

InterviewSessionSchema.index({ userId: 1, createdAt: -1 })
InterviewSessionSchema.index({ userId: 1, interviewType: 1 })
InterviewSessionSchema.index({ userId: 1, status: 1 })
InterviewSessionSchema.index({ userId: 1, level: 1 })

export const InterviewSession =
  mongoose.models.InterviewSession ||
  mongoose.model<IInterviewSessionDocument>("InterviewSession", InterviewSessionSchema)
