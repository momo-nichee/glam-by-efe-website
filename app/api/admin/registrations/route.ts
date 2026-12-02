import { NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import type { EnrolmentRecord } from '@/lib/class-enrolment'
import {
  getEnrolment,
  listEnrolments,
  sendRegistrationDecisionWebhook,
  setRegistrationDecision,
} from '@/lib/class-enrolment'

export async function GET() {
  if (!await isAdminAuthenticated()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  try {
    return NextResponse.json({ registrations: await listEnrolments() }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('[glam-by-efe] could not list registrations', error)
    return NextResponse.json({ error: 'Could not load registrations.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  if (!await isAdminAuthenticated()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  let body: { reference?: unknown; action?: unknown }
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  if (typeof body.reference !== 'string' || !/^EFE-[0-9a-f-]{36}$/i.test(body.reference) || (body.action !== 'confirmed' && body.action !== 'declined')) {
    return NextResponse.json({ error: 'Invalid registration action.' }, { status: 400 })
  }

  const record = await getEnrolment(body.reference)
  if (!record) return NextResponse.json({ error: 'Registration not found.' }, { status: 404 })
  if (record.status !== 'paid_pending_review') {
    return NextResponse.json({ error: 'This registration is no longer waiting for review.' }, { status: 409 })
  }

  const action = body.action
  const changedAt = new Date().toISOString()
  try {
    const changed = await setRegistrationDecision(record, action, changedAt)
    if (!changed) return NextResponse.json({ error: 'This registration is no longer waiting for review.' }, { status: 409 })
    const updated: EnrolmentRecord = {
      ...record,
      status: action,
      ...(action === 'confirmed' ? { confirmedAt: changedAt } : { declinedAt: changedAt }),
    }
    try { await sendRegistrationDecisionWebhook(updated, action) } catch (error) {
      console.error('[glam-by-efe] registration decision webhook failed', error)
    }
    return NextResponse.json({ ok: true, registration: updated })
  } catch (error) {
    console.error('[glam-by-efe] registration action failed', error)
    return NextResponse.json({ error: 'Could not save this registration.' }, { status: 503 })
  }
}
