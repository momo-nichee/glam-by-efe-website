import { NextResponse } from 'next/server'
import { getUnavailableDates } from '@/lib/availability-store'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json(await getUnavailableDates())
}
