import { NextResponse } from 'next/server'
import {
  BOOKING_LOCATIONS,
  BOOKING_SERVICES,
  CLASS_LEVEL_VALUES,
  isPastDate,
  isValidIsoDate,
  isValidWhatsApp,
  needsPersonalContact,
  type FormType,
} from '@/lib/validation'
import { isUnavailableDate, unavailableDateMessage } from '@/lib/availability'

const FORM_TYPES: string[] = ['booking', 'class', 'inquiry', 'complaint', 'urgent_date_request']
const SUBMISSION_SOURCE = 'glam-by-efe-website'
const DELIVERY_ERROR =
  'We could not send your request right now. Please try again or message Efe on WhatsApp.'

function text(body: Record<string, unknown>, key: string, max = 2000): string {
  const value = body[key]
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function fail(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status })
}

export async function POST(request: Request) {
  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return fail('We could not read your request. Please try again.')
  }

  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return fail('We could not read your request. Please try again.')
  }
  const body = raw as Record<string, unknown>

  // A filled honeypot is silently ignored so automated senders cannot probe validation.
  if (text(body, 'company', 200)) {
    return NextResponse.json({ ok: true })
  }

  const formType = text(body, 'formType') as FormType
  if (!FORM_TYPES.includes(formType)) {
    return fail('Unknown form type.')
  }

  const name = text(body, 'name', 120)
  const whatsapp = text(body, 'whatsapp', 40)
  if (!name) return fail('Please enter your name.')
  if (!isValidWhatsApp(whatsapp)) {
    return fail('Please enter a phone number with at least 10 digits.')
  }

  const submission: Record<string, unknown> = {
    formType,
    name,
    whatsapp,
    submittedAt: new Date().toISOString(),
    source: SUBMISSION_SOURCE,
  }

  if (formType === 'booking') {
    const service = text(body, 'service')
    const eventDate = text(body, 'eventDate')
    const location = text(body, 'location')
    if (!(BOOKING_SERVICES as readonly string[]).includes(service)) {
      return fail('Please choose a service.')
    }
    if (!isValidIsoDate(eventDate) || isPastDate(eventDate)) {
      return fail('Please choose an event date that is today or later.')
    }
    if (isUnavailableDate(eventDate)) return fail(unavailableDateMessage, 409)
    if (!(BOOKING_LOCATIONS as readonly string[]).includes(location)) {
      return fail('Please choose where you would like your makeup done.')
    }
    const needsPersonalReview = needsPersonalContact(service, eventDate)
    const reviewReason =
      service === 'Makeup class'
        ? 'makeup_class'
        : needsPersonalReview
          ? 'short_notice'
          : null

    Object.assign(submission, {
      service,
      eventDate,
      location,
      venue: text(body, 'venue', 200),
      notes: text(body, 'notes'),
      needsPersonalReview,
      reviewReason,
      dateConfirmed: false,
    })
  }

  if (formType === 'class') {
    const level = text(body, 'level')
    const startDate = text(body, 'startDate')
    if (!(CLASS_LEVEL_VALUES as readonly string[]).includes(level)) {
      return fail('Please choose a class level.')
    }
    if (!isValidIsoDate(startDate) || isPastDate(startDate)) {
      return fail('Please choose a start date that is today or later.')
    }
    Object.assign(submission, { level, startDate, message: text(body, 'message') })
  }

  if (formType === 'inquiry' || formType === 'complaint') {
    const message = text(body, 'message')
    const bookingDate = text(body, 'bookingDate')
    if (!message) return fail('Please write your message.')
    if (bookingDate && !isValidIsoDate(bookingDate)) {
      return fail('Please enter a valid booking date.')
    }
    Object.assign(submission, { message, bookingDate })
    Object.assign(submission, { priority: formType === 'complaint' ? 'high' : 'normal' })
  }

  if (formType === 'urgent_date_request') {
    const message = text(body, 'message')
    const eventDate = text(body, 'eventDate')
    if (!message) return fail('Please write your message.')
    if (!isValidIsoDate(eventDate)) return fail('Please enter a valid event date.')
    Object.assign(submission, { message, eventDate, priority: 'urgent' })
  }

  const webhookUrl = process.env.WEBHOOK_URL?.trim()
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
        signal: AbortSignal.timeout(10_000),
      })
      if (!response.ok) return fail(DELIVERY_ERROR, 502)
    } catch {
      return fail(DELIVERY_ERROR, 502)
    }
  } else {
    console.log('[glam-by-efe] new submission', JSON.stringify(submission))
  }

  return NextResponse.json({ ok: true })
}
