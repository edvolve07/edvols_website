import mongoose, { Schema, Document } from "mongoose"

export interface IUserProfile {
  avatar?: string
  bio?: string
  dateOfBirth?: Date
  gender?: "male" | "female" | "other" | "prefer_not_to_say"
  address?: {
    street?: string
    city?: string
    state?: string
    pincode?: string
    country?: string
  }
}

export interface IEducation {
  institution: string
  degree: string
  branch: string
  startYear: number
  endYear?: number
  currentYear?: "1st" | "2nd" | "3rd" | "4th" | "5th" | "graduated"
  cgpa?: number
  percentage?: number
}

export interface ITargetPlacement {
  targetCompanies?: string[]
  targetRole?: string
  expectedSalary?: {
    min?: number
    max?: number
    currency?: string
  }
  preferredLocation?: string[]
  skills?: string[]
  programmingLanguages?: string[]
}

export interface IUserPreferences {
  emailNotifications: boolean
  smsNotifications: boolean
  practiceReminders: boolean
  weeklyReport: boolean
  theme: "light" | "dark" | "system"
  language: string
}

export interface IUserDocument extends Document {
  name: string
  email: string
  phone: string
  password: string
  role: "student" | "institution" | "faculty" | "admin"
  institutionId?: mongoose.Types.ObjectId
  institutionName?: string
  gstNumber?: string
  isVerified: boolean
  isActive: boolean
  emailVerificationToken?: string
  emailVerificationTokenExpires?: Date
  subscriptionId?: mongoose.Types.ObjectId
  profile: IUserProfile
  education?: IEducation
  targetPlacement?: ITargetPlacement
  preferences: IUserPreferences
  stats: {
    totalInterviews: number
    completedInterviews: number
    averageScore: number
    highestScore: number
    currentStreak: number
    longestStreak: number
    totalPracticeHours: number
    lastPracticeDate?: Date
    placementReadinessScore: number
  }
  onboarding: {
    completed: boolean
    completedSteps: string[]
    startedAt?: Date
    completedAt?: Date
  }
  referralCode?: string
  referredBy?: mongoose.Types.ObjectId
  lastLoginAt?: Date
  loginCount: number
  createdAt: Date
  updatedAt: Date
}

const UserSchema = new Schema<IUserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "institution", "faculty", "admin"], default: "student" },
    institutionId: { type: Schema.Types.ObjectId, ref: "Institution" },
    institutionName: { type: String, trim: true },
    gstNumber: { type: String, trim: true },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    emailVerificationToken: { type: String },
    emailVerificationTokenExpires: { type: Date },
    subscriptionId: { type: Schema.Types.ObjectId, ref: "Subscription" },
    profile: {
      avatar: { type: String },
      bio: { type: String, maxlength: 500 },
      dateOfBirth: { type: Date },
      gender: { type: String, enum: ["male", "female", "other", "prefer_not_to_say"] },
      address: {
        street: { type: String },
        city: { type: String },
        state: { type: String },
        pincode: { type: String },
        country: { type: String, default: "India" },
      },
    },
    education: {
      institution: { type: String },
      degree: { type: String },
      branch: { type: String },
      startYear: { type: Number },
      endYear: { type: Number },
      currentYear: { type: String, enum: ["1st", "2nd", "3rd", "4th", "5th", "graduated"] },
      cgpa: { type: Number, min: 0, max: 10 },
      percentage: { type: Number, min: 0, max: 100 },
    },
    targetPlacement: {
      targetCompanies: [{ type: String }],
      targetRole: { type: String },
      expectedSalary: {
        min: { type: Number },
        max: { type: Number },
        currency: { type: String, default: "INR" },
      },
      preferredLocation: [{ type: String }],
      skills: [{ type: String }],
      programmingLanguages: [{ type: String }],
    },
    preferences: {
      emailNotifications: { type: Boolean, default: true },
      smsNotifications: { type: Boolean, default: false },
      practiceReminders: { type: Boolean, default: true },
      weeklyReport: { type: Boolean, default: true },
      theme: { type: String, enum: ["light", "dark", "system"], default: "system" },
      language: { type: String, default: "en" },
    },
    stats: {
      totalInterviews: { type: Number, default: 0 },
      completedInterviews: { type: Number, default: 0 },
      averageScore: { type: Number, default: 0 },
      highestScore: { type: Number, default: 0 },
      currentStreak: { type: Number, default: 0 },
      longestStreak: { type: Number, default: 0 },
      totalPracticeHours: { type: Number, default: 0 },
      lastPracticeDate: { type: Date },
      placementReadinessScore: { type: Number, default: 0, min: 0, max: 100 },
    },
    onboarding: {
      completed: { type: Boolean, default: false },
      completedSteps: [{ type: String }],
      startedAt: { type: Date },
      completedAt: { type: Date },
    },
    referralCode: { type: String, unique: true, sparse: true },
    referredBy: { type: Schema.Types.ObjectId, ref: "User" },
    lastLoginAt: { type: Date },
    loginCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

UserSchema.index({ email: 1 })
UserSchema.index({ role: 1 })
UserSchema.index({ institutionId: 1 })
UserSchema.index({ "stats.placementReadinessScore": -1 })
UserSchema.index({ referralCode: 1 }, { sparse: true })

export const User = mongoose.models.User || mongoose.model<IUserDocument>("User", UserSchema)
