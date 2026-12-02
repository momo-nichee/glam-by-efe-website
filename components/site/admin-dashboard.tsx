'use client'

import { useState } from 'react'
import { AvailabilityCalendar } from '@/components/site/availability-calendar'
import { AdminRegistrations } from '@/components/site/admin-registrations'

type Tab = 'dates' | 'registrations'

export function AdminDashboard({ unavailableDates }: { unavailableDates: string[] }) {
  const [tab, setTab] = useState<Tab>('dates')
  return <>
    <div role="tablist" aria-label="Admin sections" className="mb-6 flex gap-2 border-b border-border">
      <button type="button" role="tab" aria-selected={tab === 'dates'} onClick={() => setTab('dates')} className={`min-h-11 border-b-2 px-4 text-sm font-semibold ${tab === 'dates' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>Dates</button>
      <button type="button" role="tab" aria-selected={tab === 'registrations'} onClick={() => setTab('registrations')} className={`min-h-11 border-b-2 px-4 text-sm font-semibold ${tab === 'registrations' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>Registrations</button>
    </div>
    <section role="tabpanel" hidden={tab !== 'dates'} aria-label="Dates">
      <AvailabilityCalendar adminMode initialUnavailableDates={unavailableDates} />
    </section>
    <section role="tabpanel" hidden={tab !== 'registrations'} aria-label="Registrations">
      <AdminRegistrations active={tab === 'registrations'} />
    </section>
  </>
}
