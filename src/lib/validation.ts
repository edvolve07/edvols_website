import { z } from "zod"
import { NextResponse } from "next/server"

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().trim().toLowerCase().email("Invalid email address").max(255),
  phone: z.string().trim().regex(/^(\+91|91)?[6-9]\d{9}$/, "Invalid phone number"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .max(128, "Password is too long"),
  institutionName: z.string().trim().max(200, "Institution name is too long").optional(),
})

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address").max(255),
  password: z.string().min(1, "Password is required").max(128),
})

export const upgradeSchema = z.object({
  newPlanId: z.string().min(1, "newPlanId is required"),
})

export const renewSchema = z.object({
  planId: z.string().min(1, "planId is required"),
})

export const gatewaySchema = z.enum(["razorpay", "stripe"])

export const userDetailsSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Invalid email address").max(255),
  phone: z.string().trim().regex(/^(\+91|91)?[6-9]\d{9}$/, "Invalid phone number"),
  institutionName: z.string().trim().max(200).optional(),
  gstNumber: z.string().trim().max(50).optional(),
})

export const checkoutSchema = z.object({
  type: z.enum(["purchase", "upgrade", "renew"]),
  planId: z.string().min(1, "planId is required"),
  gateway: gatewaySchema.optional(),
  userDetails: userDetailsSchema.optional(),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>
export type UserDetailsInput = z.infer<typeof userDetailsSchema>

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; response: NextResponse }

export function validateWithSchema<T>(schema: z.ZodType<T>, data: unknown): ValidationResult<T> {
  const result = schema.safeParse(data)
  if (result.success) {
    return { success: true, data: result.data }
  }
  const fieldErrors = result.error.flatten().fieldErrors
  return {
    success: false,
    response: NextResponse.json(
      { error: "Invalid input", fields: fieldErrors },
      { status: 400 }
    ),
  }
}
