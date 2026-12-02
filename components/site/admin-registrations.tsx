'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { EnrolmentRecord, EnrolmentStatus } from '@/lib/class-enrolment'

type Filter = 'all' | 'paid' | 'confirmed' | 'declined'
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'paid', label: 'Paid and waiting' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'declined', label: 'Declined' },
]

const STATUS_STYLE: Record<EnrolmentStatus, string> = {
  pending_payment: 'bg-muted text-muted-foreground',
  paid_pending_review: 'bg-amber-100 text-amber-900',
  confirmed: 'bg-green-100 text-green-900',
  declined: 'bg-red-100 text-red-900',
}

function fee(amount: number) {
  return `₦${(amount / 100).toLocaleString('en-NG', { maximumFractionDigits: 0 })}`
}

export function AdminRegistrations({ active }: { active: boolean }) {
  const [records, setRecords] = useState<EnrolmentRecord[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [declineReference, setDeclineReference] = useState('')
  const [savedReference, setSavedReference] = useState('')
  const [savingReference, setSavingReference] = useState('')

  useEffect(() => {
    if (!active) return
    let cancelled = false
    setLoading(true)
    fetch('/api/admin/registrations', { cache: 'no-store' })
      .then(async (response) => {
        const result = await response.json()
        if (!response.ok) throw new Error(result.error || 'Could not load registrations.')
        return result.registrations as EnrolmentRecord[]
      })
      .then((result) => { if (!cancelled) setRecords(result) })
      .catch((cause) => { if (!cancelled) setError(cause instanceof Error ? cause.message : 'Could not load registrations.') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [active])

  const visibleRecords = useMemo(() => records.filter((record) => {
    if (filter === 'paid') return record.status === 'paid_pending_review'
    if (filter === 'confirmed' || filter === 'declined') return record.status === filter
    return true
  }), [filter, records])

  async function update(record: EnrolmentRecord, action: 'confirmed' | 'declined') {
    setSavingReference(record.reference)
    setSavedReference('')
    setError('')
    try {
      const response = await fetch('/api/admin/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference: record.reference, action }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not save this registration.')
      setRecords((current) => current.map((item) => item.reference === record.reference ? result.registration : item))
      setSavedReference(record.reference)
      setDeclineReference('')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save this registration.')
    } finally {
      setSavingReference('')
    }
  }

  return <div className="flex flex-col gap-5">
    <div role="group" aria-label="Filter registrations" className="flex flex-wrap gap-2">
      {FILTERS.map((item) => <button key={item.key} type="button" aria-pressed={filter === item.key} onClick={() => setFilter(item.key)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${filter === item.key ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card text-foreground'}`}>{item.label}</button>)}
    </div>
    {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
    {loading ? <p className="text-sm text-muted-foreground">Loading registrations…</p> : visibleRecords.length === 0 ? <p className="text-sm text-muted-foreground">No registrations found.</p> : (
      <ul className="flex flex-col gap-4">
        {visibleRecords.map((record) => <li key={record.reference} className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="min-w-0 break-words text-lg font-bold text-foreground">{record.name}</h3>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[record.status]}`}>{record.status}</span>
          </div>
          <dl className="mt-4 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            <Detail label="Email" value={record.email} breakAll />
            <Detail label="WhatsApp number" value={record.phone} />
            <Detail label="Level" value={record.level} />
            <Detail label="Fee" value={fee(record.amount)} />
            <Detail label="Preferred start date" value={record.startDate} />
            <Detail label="Payment reference" value={record.reference} breakAll />
            <Detail label="Created" value={new Date(record.createdAt).toLocaleString()} />
          </dl>
          {record.status === 'declined' && <p className="mt-4 text-sm font-medium text-red-800">Refund due: refund this payment in Paystack.</p>}
          {record.status === 'paid_pending_review' && <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button type="button" disabled={savingReference === record.reference} onClick={() => void update(record, 'confirmed')} className="min-h-11 rounded-full px-5">Confirm registration</Button>
            {declineReference === record.reference ? <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-border p-3 sm:flex-row sm:items-center">
              <p className="text-sm">Confirm that you cannot offer this place?</p>
              <div className="flex shrink-0 gap-2">
                <Button type="button" variant="outline" disabled={savingReference === record.reference} onClick={() => void update(record, 'declined')} className="min-h-11 rounded-full px-4">Confirm decline</Button>
                <Button type="button" variant="ghost" onClick={() => setDeclineReference('')} className="min-h-11 rounded-full px-4">Cancel</Button>
              </div>
            </div> : <Button type="button" variant="outline" disabled={savingReference === record.reference} onClick={() => setDeclineReference(record.reference)} className="min-h-11 rounded-full px-5">Cannot offer a place</Button>}
          </div>}
          {savedReference === record.reference && <p role="status" className="mt-3 text-sm text-muted-foreground">Saved</p>}
        </li>)}
      </ul>
    )}
  </div>
}

function Detail({ label, value, breakAll = false }: { label: string; value: string; breakAll?: boolean }) {
  return <div className="min-w-0">
    <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
    <dd className={`mt-0.5 min-w-0 text-sm text-foreground ${breakAll ? 'break-all' : 'break-words'}`}>{value}</dd>
  </div>
}
