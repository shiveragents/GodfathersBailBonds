import { Resend } from 'resend'
import { NextRequest } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const RECIPIENTS = [
  'Godfatherbailbond1112@gmail.com',
  'support@shiveragents.com',
]

const FROM = "Godfather's Bail Bonds <support@godfathersbailbonds.us>"

// --- Persistent rate limiting via Upstash Redis ---
// Falls back to in-memory if UPSTASH_REDIS_REST_URL / _TOKEN are not set.

function createUpstashLimiter() {
  // Vercel Marketplace injects KV_REST_API_* names; fallback to UPSTASH_* for self-managed setups
  const url   = process.env.UPSTASH_REDIS_REST_URL   ?? process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN
  if (!url || !token) return null
  return new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, '1 h'),
    analytics: false,
    prefix: 'rl:contact',
  })
}

// Module-level singleton — reused across warm invocations of the same instance
const upstashLimiter = createUpstashLimiter()

if (upstashLimiter) {
  console.log('[contact] Rate limit: Upstash Redis (persistent, shared across all serverless instances)')
} else {
  console.warn('[contact] Rate limit: in-memory fallback — set KV_REST_API_URL + KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN) to enable persistent limiting')
}

// In-memory fallback (best-effort; not shared across separate serverless instances)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000

function inMemoryRateLimit(key: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(key)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }
  if (entry.count >= RATE_LIMIT_MAX) return false
  entry.count++
  return true
}

async function checkRateLimit(ip: string): Promise<boolean> {
  if (upstashLimiter) {
    const { success } = await upstashLimiter.limit(ip)
    return success
  }
  return inMemoryRateLimit(ip)
}

// --- Sanitisation helpers ---

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Known throwaway / spam email providers
const BLOCKED_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', 'tempmail.com', 'throwam.com',
  'maildrop.cc', 'yopmail.com', 'trashmail.com', 'fakeinbox.com',
  'sharklasers.com', 'guerrillamail.info', 'grr.la', 'getairmail.com',
  'spamgourmet.com', 'mintemail.com', '10minutemail.com', 'dispostable.com',
  'mailnull.com', 'spamherelots.com', 'example.com', 'test.com',
])

function isBlockedEmailDomain(email: string): boolean {
  const domain = email.split('@')[1]?.toLowerCase() ?? ''
  return BLOCKED_DOMAINS.has(domain)
}

function isSpamName(name: string): boolean {
  const t = name.trim()
  if (/^\d+$/.test(t)) return true           // all digits (e.g. "12345678")
  if (!/[a-zA-Z]/.test(t)) return true       // no letters at all
  if (/^(.)\1{4,}$/.test(t)) return true     // single char repeated 5+ times (e.g. "aaaaa")
  return false
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 0) return true        // phone is optional
  if (digits.length < 10 || digits.length > 15) return false
  if (/^(\d)\1+$/.test(digits)) return false  // all same digit (e.g. 1111111111)
  return true
}

function isSpamMessage(message: string): boolean {
  const t = message.trim()
  if (!t) return false                        // message is optional
  if (/^\d+$/.test(t)) return true            // purely numeric (e.g. "123456789")
  if (/^(.)\1{4,}$/.test(t)) return true      // single char repeated 5+ times
  return false
}

// --- Cloudflare Turnstile verification ---
async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY
  if (!secret) return true  // not configured — skip

  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip })
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    })
    const data = (await res.json()) as { success: boolean }
    return data.success === true
  } catch (err) {
    console.error('[contact] Turnstile verify network error — failing open', err)
    return true  // on network error, don't block genuine users
  }
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'

  // Rate limit: max 3 submissions per IP per hour (Upstash persistent / in-memory fallback)
  const allowed = await checkRateLimit(ip)
  if (!allowed) {
    return Response.json(
      { error: 'Too many submissions. Please wait before trying again, or call us at 713-224-3600.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const {
    name,
    email,
    phone,
    address,
    message,
    website,                            // honeypot — bots fill it, humans don't see it
    'cf-turnstile-response': cfToken,   // Cloudflare Turnstile token
  } = body as Record<string, string>

  // Honeypot check — silently succeed so bots can't fingerprint the defence
  if (website) {
    return Response.json({ ok: true })
  }

  // Required field validation
  if (!name || name.trim().length < 2) {
    return Response.json({ error: 'Name is required (min 2 characters).' }, { status: 422 })
  }
  if (!email || !isValidEmail(email.trim())) {
    return Response.json({ error: 'A valid email address is required.' }, { status: 422 })
  }

  // Spam content filters
  if (isSpamName(name.trim())) {
    return Response.json({ error: 'Please enter your full name.' }, { status: 422 })
  }
  if (isBlockedEmailDomain(email.trim())) {
    return Response.json({ error: 'Please use a valid personal or business email address.' }, { status: 422 })
  }
  if (phone && !isValidPhone(phone.trim())) {
    return Response.json({ error: 'Please enter a valid phone number (e.g. 713-555-0123).' }, { status: 422 })
  }
  if (isSpamMessage((message ?? '').trim())) {
    return Response.json({ error: 'Please describe how we can help you.' }, { status: 422 })
  }

  // Cloudflare Turnstile (enforced only when secret key is configured)
  if (process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY) {
    if (!cfToken) {
      return Response.json({ error: 'Bot verification required. Please try again.' }, { status: 422 })
    }
    const verified = await verifyTurnstile(cfToken, ip)
    if (!verified) {
      return Response.json({ error: 'Bot verification failed. Please try again.' }, { status: 422 })
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return Response.json({ error: 'Server configuration error.' }, { status: 500 })
  }

  // HTML-escape all user input before inserting into email template
  const safeName    = escapeHtml(name.trim().slice(0, 200))
  const safeEmail   = escapeHtml(email.trim().slice(0, 254))
  const safePhone   = escapeHtml((phone ?? '').trim().slice(0, 50))
  const safeAddress = escapeHtml((address ?? '').trim().slice(0, 200))
  const safeMessage = escapeHtml((message ?? '').trim().slice(0, 5000))

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:Arial,sans-serif;color:#222;max-width:600px;margin:0 auto;padding:24px;">
  <div style="border-top:4px solid #C9A84C;padding-top:20px;margin-bottom:24px;">
    <h1 style="font-size:22px;margin:0 0 4px;">New Contact Form Submission</h1>
    <p style="color:#777;font-size:13px;margin:0;">Godfather&rsquo;s Bail Bonds &mdash; godfathersbailbonds.us</p>
  </div>

  <table style="width:100%;border-collapse:collapse;">
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:bold;width:120px;vertical-align:top;">Name</td>
      <td style="padding:10px 0;border-bottom:1px solid #eee;">${safeName}</td>
    </tr>
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:bold;vertical-align:top;">Email</td>
      <td style="padding:10px 0;border-bottom:1px solid #eee;"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
    </tr>
    ${safePhone ? `<tr>
      <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:bold;vertical-align:top;">Phone</td>
      <td style="padding:10px 0;border-bottom:1px solid #eee;"><a href="tel:${safePhone}">${safePhone}</a></td>
    </tr>` : ''}
    ${safeAddress ? `<tr>
      <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:bold;vertical-align:top;">Address</td>
      <td style="padding:10px 0;border-bottom:1px solid #eee;">${safeAddress}</td>
    </tr>` : ''}
    ${safeMessage ? `<tr>
      <td style="padding:10px 0;font-weight:bold;vertical-align:top;">Message</td>
      <td style="padding:10px 0;white-space:pre-wrap;">${safeMessage}</td>
    </tr>` : ''}
  </table>

  <div style="margin-top:32px;padding:16px;background:#f9f9f9;border-radius:4px;font-size:13px;color:#777;">
    Reply directly to this email to respond to ${safeName}.
  </div>
</body>
</html>`

  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from: FROM,
    to: RECIPIENTS,
    replyTo: safeEmail,
    subject: `Website Inquiry – ${safeName}`,
    html,
  })

  if (error) {
    return Response.json({ error: 'Failed to send message. Please call us at 713-224-3600.' }, { status: 502 })
  }

  return Response.json({ ok: true })
}
