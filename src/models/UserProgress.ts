import mongoose, { Schema, Document } from "mongoose"

export interface ISkillProgress {
  skill: string
  category: "technical" | "communication" | "aptitude" | "problem_solving" | "leadership"
  currentLevel: number
  maxLevel: number
  score: number
  totalAttempts: number
  lastPracticed?: Date
  trend: "improving" | "stable" | "declining"
}

export interface ILevelProgress {
  level: number
  unlocked: boolean
  unlockedAt?: Date
  completed: boolean
  completedAt?: Date
  score: number
  interviewsCompleted: number
  interviewsRequired: number
}

export interface IDailyActivity {
  date: Date
  interviewsTaken: number
  practiceMinutes: number
  questionsAttempted: number
  correctAnswers: number
  xpEarned: number
  streakMaintained: boolean
}

export interface IUserProgressDocument extends Document {
  userId: mongoose.Types.ObjectId
  currentLevel: number
  overallScore: number
  placementReadiness: number
  levels: ILevelProgress[]
  skills: ISkillProgress[]
  weeklyActivity: IDailyActivity[]
  monthlyStats: {
    month: number
    year: number
    totalInterviews: number
    totalPracticeMinutes: number
    averageScore: number
    xpEarned: number
    rank?: number
  }
  achievements: {
    badgeId: string
    name: string
    description: string
    icon: string
    earnedAt: Date
    rarity: "common" | "rare" | "epic" | "legendary"
  }[]
  leaderboard: {
    globalRank?: number
    institutionRank?: number
    departmentRank?: number
    xp: number
    level: number
  }
  streaks: {
    current: number
    longest: number
    lastPracticeDate?: Date
    freezeCount: number
    maxFreezes: number
  }
  milestones: {
    id: string
    name: string
    description: string
    progress: number
    target: number
    completed: boolean
    completedAt?: Date
    reward?: string
  }[]
  createdAt: Date
  updatedAt: Date
}

const UserProgressSchema = new Schema<IUserProgressDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    currentLevel: { type: Number, default: 1 },
    overallScore: { type: Number, default: 0 },
    placementReadiness: { type: Number, default: 0, min: 0, max: 100 },
    levels: [
      {
        level: { type: Number, required: true },
        unlocked: { type: Boolean, default: false },
        unlockedAt: { type: Date },
        completed: { type: Boolean, default: false },
        completedAt: { type: Date },
        score: { type: Number, default: 0 },
        interviewsCompleted: { type: Number, default: 0 },
        interviewsRequired: { type: Number, required: true },
      },
    ],
    skills: [
      {
        skill: { type: String, required: true },
        category: {
          type: String,
          enum: ["technical", "communication", "aptitude", "problem_solving", "leadership"],
        },
        currentLevel: { type: Number, default: 1 },
        maxLevel: { type: Number, default: 10 },
        score: { type: Number, default: 0 },
        totalAttempts: { type: Number, default: 0 },
        lastPracticed: { type: Date },
        trend: { type: String, enum: ["improving", "stable", "declining"], default: "stable" },
      },
    ],
    weeklyActivity: [
      {
        date: { type: Date, required: true },
        interviewsTaken: { type: Number, default: 0 },
        practiceMinutes: { type: Number, default: 0 },
        questionsAttempted: { type: Number, default: 0 },
        correctAnswers: { type: Number, default: 0 },
        xpEarned: { type: Number, default: 0 },
        streakMaintained: { type: Boolean, default: false },
      },
    ],
    monthlyStats: {
      month: { type: Number },
      year: { type: Number },
      totalInterviews: { type: Number, default: 0 },
      totalPracticeMinutes: { type: Number, default: 0 },
      averageScore: { type: Number, default: 0 },
      xpEarned: { type: Number, default: 0 },
      rank: { type: Number },
    },
    achievements: [
      {
        badgeId: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String },
        icon: { type: String },
        earnedAt: { type: Date, default: Date.now },
        rarity: { type: String, enum: ["common", "rare", "epic", "legendary"], default: "common" },
      },
    ],
    leaderboard: {
      globalRank: { type: Number },
      institutionRank: { type: Number },
      departmentRank: { type: Number },
      xp: { type: Number, default: 0 },
      level: { type: Number, default: 1 },
    },
    streaks: {
      current: { type: Number, default: 0 },
      longest: { type: Number, default: 0 },
      lastPracticeDate: { type: Date },
      freezeCount: { type: Number, default: 0 },
      maxFreezes: { type: Number, default: 3 },
    },
    milestones: [
      {
        id: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String },
        progress: { type: Number, default: 0 },
        target: { type: Number, required: true },
        completed: { type: Boolean, default: false },
        completedAt: { type: Date },
        reward: { type: String },
      },
    ],
  },
  { timestamps: true }
)

UserProgressSchema.index({ userId: 1 })
UserProgressSchema.index({ "leaderboard.xp": -1 })
UserProgressSchema.index({ "leaderboard.globalRank": 1 })
UserProgressSchema.index({ placementReadiness: -1 })

export const UserProgress =
  mongoose.models.UserProgress ||
  mongoose.model<IUserProgressDocument>("UserProgress", UserProgressSchema)
