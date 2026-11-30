import { NextResponse } from 'next/server'
import { validPaystackSignature, verifyAndProcessEnrolment } from '@/lib/class-enrolment'

export async function POST(request: Request) {
  const rawBody = await request.text()
  if (!validPaystackSignature(rawBody, request.headers.get('x-paystack-signature'))) {
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 401 })
  }

  let event: { event?: unknown; data?: { reference?: unknown } }
  try { event = JSON.parse(rawBody) as typeof event } catch {
    return NextResponse.json({ error: 'Invalid event.' }, { status: 400 })
  }
  if (event.event !== 'charge.success' || typeof event.data?.reference !== 'string') {
    return NextResponse.json({ ok: true })
  }

  try {
    await verifyAndProcessEnrolment(event.data.reference)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[glam-by-efe] Paystack webhook processing failed', error)
    return NextResponse.json({ error: 'Could not process payment event.' }, { status: 500 })
  }
}
