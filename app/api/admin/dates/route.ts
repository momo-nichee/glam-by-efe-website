import { NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { getUnavailableDates, saveUnavailableDates } from '@/lib/availability-store'

export async function POST(request: Request) {
  if (!await isAdminAuthenticated()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  let body: { date?: unknown; unavailable?: unknown }
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  if (typeof body.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(body.date) || typeof body.unavailable !== 'boolean') {
    return NextResponse.json({ error: 'Invalid date change.' }, { status: 400 })
  }
  const dates = new Set(await getUnavailableDates())
  if (body.unavailable) dates.add(body.date)
  else dates.delete(body.date)
  if (!await saveUnavailableDates([...dates])) return NextResponse.json({ error: 'Availability could not be saved. Check the database configuration.' }, { status: 503 })
  return NextResponse.json({ ok: true, unavailableDates: [...dates] })
}
