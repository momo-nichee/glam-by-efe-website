'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { isUnavailableDate, sampleUnavailableDates, unavailableDateMessage } from '@/lib/availability'
import { requestUrgentDateRequest } from '@/lib/urgent-date-request'
import { daysUntil, todayInLagos } from '@/lib/validation'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function monthDistance(from: string, to: string) {
  const [fromYear, fromMonth] = from.split('-').map(Number)
  const [toYear, toMonth] = to.split('-').map(Number)
  return (toYear - fromYear) * 12 + toMonth - fromMonth
}

function shiftMonth(month: string, amount: number) {
  const [year, monthNumber] = month.split('-').map(Number)
  const date = new Date(Date.UTC(year, monthNumber - 1 + amount, 1))
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`
}

export function AvailabilityCalendar({ adminMode = false, initialUnavailableDates = [] }: { adminMode?: boolean; initialUnavailableDates?: string[] }) {
  const today = todayInLagos()
  const firstMonth = today.slice(0, 7)
  const [visibleMonth, setVisibleMonth] = useState(firstMonth)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [dates, setDates] = useState<string[]>(adminMode ? initialUnavailableDates : [...sampleUnavailableDates])
  const [datesLoaded, setDatesLoaded] = useState(adminMode)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  useEffect(() => {
    if (adminMode) return
    fetch('/api/availability', { cache: 'no-store' })
      .then(async (response) => response.ok ? response.json() : null)
      .then((value: unknown) => { if (Array.isArray(value) && value.every((item) => typeof item === 'string')) { setDates(value); setDatesLoaded(true) } })
      .catch(() => undefined)
  }, [adminMode])
  const [year, monthNumber] = visibleMonth.split('-').map(Number)
  const monthIndex = monthNumber - 1
  const monthDate = new Date(Date.UTC(year, monthIndex, 1))
  const monthLabel = monthDate.toLocaleDateString('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  const firstWeekday = monthDate.getUTCDay()
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
  const offset = monthDistance(firstMonth, visibleMonth)
  const isTaken = (date: string) => dates.includes(date) || (!adminMode && !datesLoaded && isUnavailableDate(date))
  const selectedUnavailable = selectedDate ? isTaken(selectedDate) : false
  const selectedNeedsReview =
    selectedDate !== null && !selectedUnavailable && daysUntil(selectedDate, today) < 14
  const bookHref = selectedDate
    ? `/book?service=${encodeURIComponent('Bridal makeup')}&date=${selectedDate}`
    : '/book'

  function changeMonth(amount: number) {
    setVisibleMonth((current) => shiftMonth(current, amount))
    setSelectedDate(null)
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Previous month"
          disabled={offset <= 0}
          onClick={() => changeMonth(-1)}
          className="size-10 shrink-0 rounded-full"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </Button>
        <h3 className="text-center text-lg font-semibold text-foreground">{monthLabel}</h3>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Next month"
          disabled={offset >= 5}
          onClick={() => changeMonth(1)}
          className="size-10 shrink-0 rounded-full"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </Button>
      </div>

      <div role="grid" aria-label={monthLabel} className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((weekday) => (
          <div
            key={weekday}
            role="columnheader"
            className="pb-2 text-center text-[10px] font-medium text-muted-foreground sm:text-xs"
          >
            {weekday}
          </div>
        ))}
        {Array.from({ length: firstWeekday }, (_, index) => (
          <div key={`empty-${index}`} role="gridcell" aria-hidden="true" />
        ))}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1
          const date = `${visibleMonth}-${String(day).padStart(2, '0')}`
          const past = date < today
          const unavailable = isTaken(date)
          const selected = selectedDate === date
          const status = past ? 'past date' : unavailable ? 'not available' : 'available'

          return (
            <button
              key={date}
              type="button"
              role="gridcell"
              aria-label={`${monthLabel} ${day}, ${status}`}
              aria-pressed={adminMode ? unavailable : selected}
              aria-current={date === today ? 'date' : undefined}
              disabled={past || (adminMode && saving)}
              onClick={() => {
                if (!adminMode) { setSelectedDate(date); return }
                setSelectedDate(date)
                setSaved(false)
                setSaveError('')
                setSaving(true)
                fetch('/api/admin/dates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date, unavailable: !unavailable }) })
                  .then(async (response) => {
                    if (!response.ok) throw new Error('Could not save this date.')
                    const value = await response.json()
                    setDates(value.unavailableDates)
                    setSaved(true)
                  })
                  .catch((error: Error) => setSaveError(error.message))
                  .finally(() => setSaving(false))
              }}
              className={cn(
                'flex min-h-14 w-full flex-col items-center justify-start gap-1 rounded-lg border px-0.5 py-1 text-[11px] font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none sm:min-h-16 sm:text-sm',
                past
                  ? 'cursor-not-allowed border-transparent bg-transparent text-muted-foreground/40'
                  : unavailable
                    ? 'border-border bg-muted text-muted-foreground'
                    : 'border-border bg-card text-foreground hover:border-primary/50 hover:bg-secondary',
                selected && !past && 'ring-2 ring-primary/30',
              )}
            >
              <span>{day}</span>
              {unavailable && (
                <span className="w-full text-center text-[7px] leading-tight sm:text-[8px]">
                  Not available
                </span>
              )}
            </button>
          )
        })}
      </div>

      {adminMode ? <p className="mt-4 min-h-5 text-center text-xs text-muted-foreground" aria-live="polite">{saving ? 'Saving…' : saveError || (saved ? 'Saved' : 'Click a date to toggle Available and Taken.')}</p> : selectedDate && (
        <div className="mt-5 flex flex-col items-center gap-3 text-center" aria-live="polite">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {selectedUnavailable
              ? unavailableDateMessage
              : selectedNeedsReview
                ? 'Efe will review this date personally.'
                : 'Available. Your date is confirmed after your 70% deposit.'}
          </p>
          {selectedUnavailable ? (
            <Button
              type="button"
              className="h-11 w-full rounded-full font-semibold sm:w-auto sm:px-6"
              onClick={() => requestUrgentDateRequest(selectedDate)}
            >
              Talk to Efe urgently
            </Button>
          ) : (
            <Button
              nativeButton={false}
              render={<Link href={bookHref} />}
              className="h-11 w-full rounded-full font-semibold sm:w-auto sm:px-6"
            >
              Book this date
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
