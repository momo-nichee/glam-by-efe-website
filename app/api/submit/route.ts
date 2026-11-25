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

const FORM_TYPES: FormType[] = ['booking', 'class', 'inquiry', 'complaint']

function text(body: Record<string, unknown>, key: string, max = 2000): string {
  const value = body[key]
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function fail(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return fail('We could not read your request. Please try again.')
  }

  const formType = text(body, 'formType') as FormType
  if (!FORM_TYPES.includes(formType)) {
    return fail('Unknown form type.')
  }

  const name = text(body, 'name', 120)
  const whatsapp = text(body, 'whatsapp', 40)
  if (!name) return fail('Please enter your name.')
  if (!isValidWhatsApp(whatsapp)) {
    return fail('Please enter a valid Nigerian WhatsApp number, e.g. 0903 073 4625.')
  }

  const submission: Record<string, string> = { formType, name, whatsapp }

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
    if (!(BOOKING_LOCATIONS as readonly string[]).includes(location)) {
      return fail('Please choose where you would like your makeup done.')
    }
    Object.assign(submission, {
      service,
      eventDate,
      location,
      venue: text(body, 'venue', 200),
      notes: text(body, 'notes'),
      personalContact: String(needsPersonalContact(service, eventDate)),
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
  }

  // Delivery (email, WhatsApp notification or database) is not connected yet.
  console.log('[glam-by-efe] new submission', JSON.stringify(submission))

  return NextResponse.json({ ok: true })
}
