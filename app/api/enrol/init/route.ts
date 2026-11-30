import { NextResponse } from 'next/server'
import { createEnrolment, parseEnrolmentLevel, validEmail, validPhone, validStartDate } from '@/lib/class-enrolment'

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    const value: unknown = await request.json()
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return fail('Please check your details and try again.', 400)
    body = value as Record<string, unknown>
  } catch {
    return fail('Please check your details and try again.', 400)
  }

  if (typeof body.company === 'string' && body.company.trim()) {
    return fail('Please check your details and try again.', 400)
  }
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : ''
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 254) : ''
  const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : ''
  const level = parseEnrolmentLevel(body.level)
  const startDate = typeof body.startDate === 'string' ? body.startDate : ''
  if (!name) return fail('Please enter your full name.', 400)
  if (!validEmail(email)) return fail('Please enter a valid email address.', 400)
  if (!validPhone(phone)) return fail('Please enter a phone number with at least 10 digits.', 400)
  if (!level) return fail('Please choose a class level.', 400)
  if (!validStartDate(startDate)) return fail('Please choose a start date that is today or later.', 400)

  const secret = process.env.PAYSTACK_SECRET_KEY
  if (!secret?.startsWith('sk_test_')) return fail('Test payments are not configured yet. Please try again later.', 503)

  const record = await createEnrolment({ name, email, phone, level, startDate })
  if (!record) return fail('We could not save your enrolment right now. Please try again later.', 503)

  try {
    const callbackUrl = new URL('/classes/payment-complete', new URL(request.url).origin).toString()
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: record.email,
        amount: record.amount,
        reference: record.reference,
        callback_url: callbackUrl,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    const result = await response.json() as {
      status?: boolean
      message?: string
      data?: { authorization_url?: string; reference?: string }
    }
    if (!response.ok || result.status !== true || !result.data?.authorization_url || result.data.reference !== record.reference) {
      return fail('We could not start your payment. Please try again.', 502)
    }
    return NextResponse.json({ authorization_url: result.data.authorization_url, reference: record.reference })
  } catch (error) {
    console.error('[glam-by-efe] Paystack initialization failed', error)
    return fail('We could not start your payment. Please try again.', 502)
  }
}
