import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { ADMIN_COOKIE, adminCookieOptions, createAdminSession } from '@/lib/admin-auth'

export async function POST(request: Request) {
  let body: { password?: unknown }
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  const configured = process.env.ADMIN_PASSWORD
  const supplied = typeof body.password === 'string' ? body.password : ''
  const matches = !!configured && Buffer.byteLength(configured) === Buffer.byteLength(supplied) && timingSafeEqual(Buffer.from(configured), Buffer.from(supplied))
  const session = matches ? createAdminSession() : null
  if (!session) return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 })
  const response = NextResponse.json({ ok: true })
  response.cookies.set(ADMIN_COOKIE, session, adminCookieOptions)
  return response
}
