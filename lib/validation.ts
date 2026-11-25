export type FormType = 'booking' | 'class' | 'inquiry' | 'complaint'

export const BOOKING_SERVICES = [
  'Bridal makeup',
  'Bridesmaids and guests',
  'Makeup class',
  'Other',
] as const

export const BOOKING_LOCATIONS = ["Efe's studio", 'My location'] as const

export const CLASS_LEVEL_VALUES = ['Beginner', 'Intermediate', 'Mastery'] as const

const LAGOS_TZ = 'Africa/Lagos'

/** Today's date in Benin City as YYYY-MM-DD. */
export function todayInLagos(now: Date = new Date()): string {
  return now.toLocaleDateString('en-CA', { timeZone: LAGOS_TZ })
}

function toUtcDay(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  )
}

export function isPastDate(isoDate: string, today = todayInLagos()): boolean {
  return toUtcDay(isoDate) < toUtcDay(today)
}

export function daysUntil(isoDate: string, today = todayInLagos()): number {
  return Math.round((toUtcDay(isoDate) - toUtcDay(today)) / 86_400_000)
}

/** Accepts 0903 073 4625, +234 903 073 4625 and 234903... */
export function isValidWhatsApp(value: string): boolean {
  const compact = value.replace(/[\s\-()]/g, '')
  return /^0\d{10}$/.test(compact) || /^\+?234\d{10}$/.test(compact)
}

export function needsPersonalContact(service: string, eventDate: string): boolean {
  if (service === 'Makeup class') return true
  if (service === 'Bridal makeup' && isValidIsoDate(eventDate)) {
    return daysUntil(eventDate) < 14
  }
  return false
}
