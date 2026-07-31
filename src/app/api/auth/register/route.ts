import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { generateTokens, hashPassword, generateVerificationToken, hashVerificationToken } from "@/lib/auth"
import { registerSchema, validateWithSchema } from "@/lib/validation"
import { enforceRateLimit } from "@/lib/rate-limit"
import { sendEmail, getVerificationEmail } from "@/lib/email"
import { SITE_URL } from "@/lib/site"

const VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000

export async function POST(request: NextRequest) {
  const rateLimitResponse = enforceRateLimit(request, {
    limit: 5,
    windowMs: 60 * 60 * 1000,
    keyPrefix: "register",
  })
  if (rateLimitResponse) return rateLimitResponse

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const validation = validateWithSchema(registerSchema, body)
  if (!validation.success) return validation.response
  const { name, email, phone, password, institutionName } = validation.data

  try {
    await connectDB()

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    const hashedPassword = await hashPassword(password)
    const verificationToken = generateVerificationToken()
    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      // role is intentionally hardcoded — public registration can only create
      // students. Institution/faculty/admin roles require a separate gated flow.
      role: "student",
      institutionName,
      isVerified: false,
      emailVerificationToken: hashVerificationToken(verificationToken),
      emailVerificationTokenExpires: new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS),
    })

    const verifyUrl = `${SITE_URL}/api/auth/verify?token=${verificationToken}`
    const emailResult = await sendEmail({
      to: user.email,
      subject: "Verify your EDVOLS email",
      html: getVerificationEmail({ name: user.name, verifyUrl }),
    })

    const tokens = generateTokens({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    return NextResponse.json({
      message: "User created successfully. Please verify your email.",
      verificationEmailSent: emailResult.success,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: false,
      },
      ...tokens,
    }, { status: 201 })
  } catch (error) {
    // Duplicate email can also surface as a Mongo duplicate-key error when two
    // requests race the pre-check above. Return a clean 409 in that case.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: number }).code === 11000
    ) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }
    console.error("Register error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
