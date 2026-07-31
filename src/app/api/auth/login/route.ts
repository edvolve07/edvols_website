import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { generateTokens, comparePassword } from "@/lib/auth"
import { loginSchema, validateWithSchema } from "@/lib/validation"
import { enforceRateLimit, getClientIp, rateLimit } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  const ipRateLimit = enforceRateLimit(request, {
    limit: 20,
    windowMs: 15 * 60 * 1000,
    keyPrefix: "login",
  })
  if (ipRateLimit) return ipRateLimit

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const validation = validateWithSchema(loginSchema, body)
  if (!validation.success) return validation.response
  const { email, password } = validation.data

  // Per-email rate limiting on top of the per-IP window.
  const { allowed, retryAfterSeconds } = rateLimit(
    `login:${email}:${getClientIp(request)}`,
    5,
    15 * 60 * 1000
  )
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many attempts for this account. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
    )
  }

  try {
    await connectDB()

    const user = await User.findOne({ email })
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const isValid = await comparePassword(password, user.password)
    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    if (!user.isActive) {
      return NextResponse.json({ error: "Account deactivated" }, { status: 403 })
    }

    user.lastLoginAt = new Date()
    user.loginCount += 1
    await user.save()

    const tokens = generateTokens({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    return NextResponse.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        subscriptionId: user.subscriptionId,
      },
      ...tokens,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
