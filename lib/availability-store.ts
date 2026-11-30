import 'server-only'
import { Redis } from '@upstash/redis'
import { sampleUnavailableDates } from '@/lib/availability'

const KEY = 'glam-by-efe:unavailable-dates'
let redisClient: Redis | null | undefined

function redis(): Redis | null {
  if (redisClient !== undefined) return redisClient
  const hasUpstash = !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
  const url = hasUpstash ? process.env.UPSTASH_REDIS_REST_URL : process.env.KV_REST_API_URL
  const token = hasUpstash ? process.env.UPSTASH_REDIS_REST_TOKEN : process.env.KV_REST_API_TOKEN
  redisClient = url && token ? new Redis({ url, token }) : null
  return redisClient
}

function validDates(value: unknown): string[] | null {
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item))) return null
  return [...new Set(value)]
}

export async function getUnavailableDates(): Promise<string[]> {
  const client = redis()
  if (!client) return [...sampleUnavailableDates]
  try {
    const saved = validDates(await client.get<unknown>(KEY))
    if (saved) return saved
    if (saved === null) {
      const initial = [...sampleUnavailableDates]
      await client.set(KEY, initial)
      return initial
    }
  } catch (error) {
    console.error('[glam-by-efe] availability database unavailable', error)
  }
  return [...sampleUnavailableDates]
}

export async function saveUnavailableDates(dates: string[]): Promise<boolean> {
  const client = redis()
  if (!client) return false
  try {
    await client.set(KEY, [...new Set(dates)])
    return true
  } catch (error) {
    console.error('[glam-by-efe] could not save availability', error)
    return false
  }
}
