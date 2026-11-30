import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const ADMIN_COOKIE = 'glam_admin_session'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7

function expectedSession(): string | null {
  const password = process.env.ADMIN_PASSWORD
  return password ? createHmac('sha256', password).update('glam-by-efe-admin-session').digest('hex') : null
}

export function isValidAdminSession(value: string | undefined): boolean {
  const password = process.env.ADMIN_PASSWORD
  const [expiry, signature, extra] = (value || '').split('.')
  if (!password || !expiry || !signature || extra || !/^\d+$/.test(expiry) || Number(expiry) <= Date.now()) return false
  const expected = createHmac('sha256', password).update(`glam-by-efe-admin-session:${expiry}`).digest('hex')
  return signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies()
  return isValidAdminSession(store.get(ADMIN_COOKIE)?.value)
}

export function createAdminSession(): string | null {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return null
  const expiry = String(Date.now() + COOKIE_MAX_AGE * 1000)
  const signature = createHmac('sha256', password).update(`glam-by-efe-admin-session:${expiry}`).digest('hex')
  return `${expiry}.${signature}`
}

export const adminCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge: COOKIE_MAX_AGE,
}
