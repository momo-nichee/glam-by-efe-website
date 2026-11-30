import 'server-only'
import { randomUUID, timingSafeEqual, createHmac } from 'node:crypto'
import { Redis } from '@upstash/redis'
import { isPastDate, isValidIsoDate, isValidWhatsApp } from '@/lib/validation'

export type EnrolmentLevel = 'Beginner' | 'Intermediate' | 'Masterclass'
export type EnrolmentStatus = 'pending_payment' | 'paid_pending_review'

export type EnrolmentRecord = {
  reference: string
  name: string
  email: string
  phone: string
  level: EnrolmentLevel
  startDate: string
  amount: number
  status: EnrolmentStatus
  createdAt: string
}

const AMOUNTS: Record<EnrolmentLevel, number> = {
  Beginner: 8_000_000,
  Intermediate: 12_000_000,
  Masterclass: 18_000_000,
}

let client: Redis | null | undefined

function redis(): Redis | null {
  if (client !== undefined) return client
  const hasUpstash = !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
  const url = hasUpstash ? process.env.UPSTASH_REDIS_REST_URL : process.env.KV_REST_API_URL
  const token = hasUpstash ? process.env.UPSTASH_REDIS_REST_TOKEN : process.env.KV_REST_API_TOKEN
  client = url && token ? new Redis({ url, token }) : null
  return client
}

export function amountForLevel(level: EnrolmentLevel): number {
  return AMOUNTS[level]
}

export function parseEnrolmentLevel(value: unknown): EnrolmentLevel | null {
  if (value === 'Beginner' || value === 'Intermediate' || value === 'Masterclass') return value
  if (value === 'Mastery') return 'Masterclass'
  return null
}

export function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function validStartDate(value: string): boolean {
  return isValidIsoDate(value) && !isPastDate(value)
}

export function validPhone(value: string): boolean {
  return isValidWhatsApp(value)
}

export async function createEnrolment(input: Omit<EnrolmentRecord, 'reference' | 'amount' | 'status' | 'createdAt'>): Promise<EnrolmentRecord | null> {
  const db = redis()
  if (!db) return null
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const reference = `EFE-${randomUUID()}`
    const record: EnrolmentRecord = {
      ...input,
      reference,
      amount: amountForLevel(input.level),
      status: 'pending_payment',
      createdAt: new Date().toISOString(),
    }
    try {
      const created = await db.set(`enrolment:${reference}`, record, { nx: true })
      if (created === 'OK') return record
    } catch (error) {
      console.error('[glam-by-efe] could not save class enrolment', error)
      return null
    }
  }
  return null
}

export async function getEnrolment(reference: string): Promise<EnrolmentRecord | null> {
  const db = redis()
  if (!db) return null
  try {
    return await db.get<EnrolmentRecord>(`enrolment:${reference}`)
  } catch (error) {
    console.error('[glam-by-efe] could not read class enrolment', error)
    return null
  }
}

async function claimPaidProcessing(reference: string): Promise<boolean> {
  const db = redis()
  if (!db) return false
  return (await db.set(`enrolment:paid-once:${reference}`, '1', { nx: true })) === 'OK'
}

async function releasePaidProcessing(reference: string): Promise<void> {
  const db = redis()
  if (db) await db.del(`enrolment:paid-once:${reference}`)
}

async function setEnrolmentStatus(record: EnrolmentRecord, status: EnrolmentStatus): Promise<void> {
  const db = redis()
  if (!db) throw new Error('The enrolment database is not configured.')
  await db.set(`enrolment:${record.reference}`, { ...record, status })
}

async function sendEnrolmentWebhook(record: EnrolmentRecord): Promise<void> {
  const body = {
    formType: 'class_enrolment',
    paid: true,
    status: 'paid_pending_review',
    level: record.level,
    amount: record.amount,
    name: record.name,
    email: record.email,
    phone: record.phone,
    startDate: record.startDate,
    reference: record.reference,
    submittedAt: new Date().toISOString(),
    source: 'glam-by-efe-website',
  }
  const webhookUrl = process.env.WEBHOOK_URL?.trim()
  if (!webhookUrl) {
    console.log('[glam-by-efe] paid class enrolment', JSON.stringify(body))
    return
  }
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`Class enrolment webhook returned ${response.status}.`)
}

async function verifyWithPaystack(reference: string, amount: number): Promise<boolean> {
  const secret = process.env.PAYSTACK_SECRET_KEY
  if (!secret?.startsWith('sk_test_')) return false
  const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) return false
  const result = await response.json() as { status?: boolean; data?: { status?: string; reference?: string; amount?: number } }
  return result.status === true && result.data?.status === 'success' && result.data.reference === reference && result.data.amount === amount
}

export async function verifyAndProcessEnrolment(reference: string): Promise<EnrolmentRecord | null> {
  if (!/^EFE-[0-9a-f-]{36}$/i.test(reference)) return null
  const record = await getEnrolment(reference)
  if (!record) return null
  try {
    if (!await verifyWithPaystack(reference, record.amount)) return record
  } catch (error) {
    console.error('[glam-by-efe] Paystack verification failed', error)
    return record
  }
  if (record.status === 'paid_pending_review') return record
  try {
    if (!await claimPaidProcessing(reference)) return await getEnrolment(reference)
    const paidRecord = { ...record, status: 'paid_pending_review' as const }
    try {
      await setEnrolmentStatus(record, paidRecord.status)
    } catch (error) {
      await releasePaidProcessing(reference)
      throw error
    }
    await sendEnrolmentWebhook(paidRecord)
    return paidRecord
  } catch (error) {
    console.error('[glam-by-efe] could not process paid class enrolment', error)
    return await getEnrolment(reference)
  }
}

export function validPaystackSignature(rawBody: string, signature: string | null): boolean {
  const secret = process.env.PAYSTACK_SECRET_KEY
  if (!secret?.startsWith('sk_test_') || !signature) return false
  const expected = createHmac('sha512', secret).update(rawBody).digest('hex')
  const provided = Buffer.from(signature, 'hex')
  const expectedBytes = Buffer.from(expected, 'hex')
  return provided.length === expectedBytes.length && timingSafeEqual(provided, expectedBytes)
}
