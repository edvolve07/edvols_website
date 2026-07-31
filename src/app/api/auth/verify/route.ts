import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import { hashVerificationToken } from "@/lib/auth"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token = searchParams.get("token")

  if (!token) {
    return NextResponse.json({ error: "Missing verification token" }, { status: 400 })
  }

  try {
    await connectDB()

    const user = await User.findOne({
      emailVerificationToken: hashVerificationToken(token),
    })

    if (!user) {
      return NextResponse.json({ error: "Invalid or expired verification token" }, { status: 400 })
    }

    if (user.emailVerificationTokenExpires && user.emailVerificationTokenExpires.getTime() < Date.now()) {
      return NextResponse.json({ error: "Verification token has expired" }, { status: 400 })
    }

    user.isVerified = true
    user.emailVerificationToken = undefined
    user.emailVerificationTokenExpires = undefined
    await user.save()

    return NextResponse.json({ success: true, message: "Email verified successfully" })
  } catch (error) {
    console.error("Email verification error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
