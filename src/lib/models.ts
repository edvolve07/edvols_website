export interface IUserProfile {
  avatar?: string
  bio?: string
  dateOfBirth?: string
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

export interface IUserStats {
  totalInterviews: number
  completedInterviews: number
  averageScore: number
  highestScore: number
  currentStreak: number
  longestStreak: number
  totalPracticeHours: number
  lastPracticeDate?: string
  placementReadinessScore: number
}

export interface IUserOnboarding {
  completed: boolean
  completedSteps: string[]
  startedAt?: string
  completedAt?: string
}

export interface IUser {
  _id: string
  name: string
  email: string
  phone: string
  password: string
  role: "student" | "institution" | "faculty" | "admin"
  institutionId?: string
  institutionName?: string
  gstNumber?: string
  isVerified: boolean
  isActive: boolean
  subscriptionId?: string
  profile: IUserProfile
  education?: IEducation
  targetPlacement?: ITargetPlacement
  preferences: IUserPreferences
  stats: IUserStats
  onboarding: IUserOnboarding
  referralCode?: string
  referredBy?: string
  lastLoginAt?: string
  loginCount: number
  createdAt: string
  updatedAt: string
}

export interface IDepartment {
  name: string
  code: string
  head?: string
  studentCount: number
  isActive: boolean
}

export interface IInstitutionSettings {
  allowStudentSelfRegistration: boolean
  requireApprovalForStudents: boolean
  allowDepartmentWiseAnalytics: boolean
  customAssessmentEnabled: boolean
  placementDriveTracking: boolean
  bulkStudentUpload: boolean
  customReports: boolean
  apiAccess: boolean
  ssoEnabled: boolean
  brandingEnabled: boolean
}

export interface IInstitutionStats {
  totalStudents: number
  activeStudents: number
  totalFaculty: number
  averagePlacementRate: number
  totalPlacementDrives: number
  averageStudentScore: number
  topPerformingDepartment?: string
  lastUpdated?: string
}

export interface IInstitution {
  _id: string
  name: string
  email: string
  phone: string
  address: {
    street?: string
    city: string
    state: string
    pincode?: string
    country: string
  }
  website?: string
  logo?: string
  subscriptionId?: string
  departments: IDepartment[]
  studentCount: number
  facultyCount: number
  settings: IInstitutionSettings
  stats: IInstitutionStats
  contactPerson: {
    name: string
    email: string
    phone: string
    designation: string
  }
  subscription?: {
    planId: string
    startDate: string
    expiryDate: string
    status: "active" | "expired" | "cancelled" | "pending"
  }
  isActive: boolean
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface IPlan {
  _id: string
  planId: string
  name: string
  duration: number
  price: number
  description: string
  features: Record<string, boolean>
  modules: string[]
  interviewLevels: number
  storage: string
  support: string
  certificate: boolean
  reports: string
  isActive: boolean
}

export interface ISubscription {
  _id: string
  userId: string
  planId: string
  planName: string
  startDate: string
  expiryDate: string
  status: "active" | "expired" | "cancelled" | "pending"
  autoRenew: boolean
  paymentId?: string
  amount: number
  createdAt: string
}

export interface ITransaction {
  _id: string
  userId: string
  subscriptionId?: string
  amount: number
  currency: string
  status: "pending" | "success" | "failed"
  paymentMethod: string
  paymentGateway: "razorpay" | "stripe"
  gatewayPaymentId?: string
  gatewayOrderId?: string
  description?: string
  createdAt: string
}

export interface IInvoice {
  _id: string
  invoiceNumber: string
  userId: string
  subscriptionId: string
  transactionId: string
  amount: number
  gstAmount?: number
  totalAmount: number
  status: "paid" | "pending" | "cancelled"
  dueDate: string
  paidAt?: string
  createdAt: string
}

export interface ICoupon {
  _id: string
  code: string
  discountType: "percentage" | "fixed"
  discountValue: number
  maxUses: number
  currentUses: number
  minAmount?: number
  validFrom: string
  validUntil: string
  isActive: boolean
}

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

export interface IInterviewSession {
  _id: string
  userId: string
  interviewType: "hr" | "technical" | "behavioral" | "domain" | "system_design" | "leadership" | "stress" | "final_placement"
  level: 1 | 2 | 3 | 4 | 5 | 6
  companySpecific?: string
  roleTargeted?: string
  status: "scheduled" | "in_progress" | "completed" | "cancelled" | "timeout"
  startedAt?: string
  completedAt?: string
  duration: number
  questions: IQuestionResponse[]
  feedback?: IInterviewFeedback
  resumeUsed?: string
  recordingUrl?: string
  transcriptUrl?: string
  metadata: {
    difficulty: "easy" | "medium" | "hard" | "adaptive"
    isRetake: boolean
    originalSessionId?: string
    deviceType?: "desktop" | "tablet" | "mobile"
    browser?: string
  }
  xpEarned: number
  badgesEarned?: string[]
  createdAt: string
  updatedAt: string
}

export interface ISkillProgress {
  skill: string
  category: "technical" | "communication" | "aptitude" | "problem_solving" | "leadership"
  currentLevel: number
  maxLevel: number
  score: number
  totalAttempts: number
  lastPracticed?: string
  trend: "improving" | "stable" | "declining"
}

export interface ILevelProgress {
  level: number
  unlocked: boolean
  unlockedAt?: string
  completed: boolean
  completedAt?: string
  score: number
  interviewsCompleted: number
  interviewsRequired: number
}

export interface IDailyActivity {
  date: string
  interviewsTaken: number
  practiceMinutes: number
  questionsAttempted: number
  correctAnswers: number
  xpEarned: number
  streakMaintained: boolean
}

export interface IAchievement {
  badgeId: string
  name: string
  description: string
  icon: string
  earnedAt: string
  rarity: "common" | "rare" | "epic" | "legendary"
}

export interface ILeaderboard {
  globalRank?: number
  institutionRank?: number
  departmentRank?: number
  xp: number
  level: number
}

export interface IStreak {
  current: number
  longest: number
  lastPracticeDate?: string
  freezeCount: number
  maxFreezes: number
}

export interface IMilestone {
  id: string
  name: string
  description: string
  progress: number
  target: number
  completed: boolean
  completedAt?: string
  reward?: string
}

export interface IUserProgress {
  _id: string
  userId: string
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
  achievements: IAchievement[]
  leaderboard: ILeaderboard
  streaks: IStreak
  milestones: IMilestone[]
  createdAt: string
  updatedAt: string
}

export interface INotification {
  _id: string
  userId: string
  type: "interview_reminder" | "achievement" | "level_unlock" | "subscription" | "streak" | "weekly_report" | "system" | "placement_drive" | "faculty_message"
  title: string
  message: string
  data?: Record<string, unknown>
  read: boolean
  readAt?: string
  actionUrl?: string
  priority: "low" | "medium" | "high" | "urgent"
  expiresAt?: string
  createdAt: string
  updatedAt: string
}

export interface ITicketMessage {
  senderId: string
  senderRole: "user" | "support" | "admin"
  message: string
  attachments?: string[]
  createdAt: string
}

export interface ISupportTicket {
  _id: string
  userId: string
  ticketNumber: string
  subject: string
  description: string
  category: "technical" | "billing" | "account" | "feature_request" | "bug_report" | "general"
  priority: "low" | "medium" | "high" | "urgent"
  status: "open" | "in_progress" | "waiting_for_user" | "resolved" | "closed"
  assignedTo?: string
  messages: ITicketMessage[]
  tags?: string[]
  relatedInterviewId?: string
  resolvedAt?: string
  closedAt?: string
  satisfactionRating?: number
  feedback?: string
  createdAt: string
  updatedAt: string
}
