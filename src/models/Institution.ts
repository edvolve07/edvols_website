import mongoose, { Schema, Document } from "mongoose"

export interface IDepartment {
  name: string
  code: string
  head?: mongoose.Types.ObjectId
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
  lastUpdated?: Date
}

export interface IInstitutionDocument extends Document {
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
  subscriptionId?: mongoose.Types.ObjectId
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
    startDate: Date
    expiryDate: Date
    status: "active" | "expired" | "cancelled" | "pending"
  }
  isActive: boolean
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

const InstitutionSchema = new Schema<IInstitutionDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    address: {
      street: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String },
      country: { type: String, default: "India" },
    },
    website: { type: String },
    logo: { type: String },
    subscriptionId: { type: Schema.Types.ObjectId, ref: "Subscription" },
    departments: [
      {
        name: { type: String, required: true },
        code: { type: String, required: true },
        head: { type: Schema.Types.ObjectId, ref: "User" },
        studentCount: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
      },
    ],
    studentCount: { type: Number, default: 0 },
    facultyCount: { type: Number, default: 0 },
    settings: {
      allowStudentSelfRegistration: { type: Boolean, default: false },
      requireApprovalForStudents: { type: Boolean, default: true },
      allowDepartmentWiseAnalytics: { type: Boolean, default: true },
      customAssessmentEnabled: { type: Boolean, default: false },
      placementDriveTracking: { type: Boolean, default: false },
      bulkStudentUpload: { type: Boolean, default: true },
      customReports: { type: Boolean, default: false },
      apiAccess: { type: Boolean, default: false },
      ssoEnabled: { type: Boolean, default: false },
      brandingEnabled: { type: Boolean, default: false },
    },
    stats: {
      totalStudents: { type: Number, default: 0 },
      activeStudents: { type: Number, default: 0 },
      totalFaculty: { type: Number, default: 0 },
      averagePlacementRate: { type: Number, default: 0 },
      totalPlacementDrives: { type: Number, default: 0 },
      averageStudentScore: { type: Number, default: 0 },
      topPerformingDepartment: { type: String },
      lastUpdated: { type: Date },
    },
    contactPerson: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      designation: { type: String, required: true },
    },
    subscription: {
      planId: { type: String },
      startDate: { type: Date },
      expiryDate: { type: Date },
      status: { type: String, enum: ["active", "expired", "cancelled", "pending"], default: "pending" },
    },
    isActive: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
)

InstitutionSchema.index({ email: 1 })
InstitutionSchema.index({ "subscription.status": 1 })
InstitutionSchema.index({ isActive: 1 })
InstitutionSchema.index({ "departments.name": 1 })

export const Institution =
  mongoose.models.Institution ||
  mongoose.model<IInstitutionDocument>("Institution", InstitutionSchema)
