import { NextResponse } from "next/server"

interface RateLimitEntry {
  count: number
  resetAt: number
}

// In-memory sliding-window store. NOTE: this is per-serverless-instance.
// For production scale across multiple instances/regions, move this to Redis
// (or a Mongo-backed store) before relying on it as a hard security control.
const store = new Map<string, RateLimitEntry>()

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const entry = store.get(key)

  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, retryAfterSeconds: 0 }
  }

  if (entry.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    }
  }

  entry.count += 1
  return { allowed: true, retryAfterSeconds: 0 }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return request.headers.get("x-real-ip") || "unknown"
}

export function enforceRateLimit(
  request: Request,
  opts: { limit: number; windowMs: number; keyPrefix: string }
): NextResponse | null {
  const ip = getClientIp(request)
  const { allowed, retryAfterSeconds } = rateLimit(
    `${opts.keyPrefix}:${ip}`,
    opts.limit,
    opts.windowMs
  )
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
    )
  }
  return null
}
