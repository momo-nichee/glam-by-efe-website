import type { Metadata } from 'next'
import { AvailabilityCalendar } from '@/components/site/availability-calendar'
import { AdminLogin } from '@/components/site/admin-login'
import { AdminLogout } from '@/components/site/admin-logout'
import { getUnavailableDates } from '@/lib/availability-store'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!await isAdminAuthenticated()) {
    return <main className="mx-auto min-h-[65vh] max-w-md px-4 py-16 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-primary">Admin</h1>
      <AdminLogin />
    </main>
  }
  const unavailableDates = await getUnavailableDates()
  return <main className="mx-auto min-h-[65vh] max-w-3xl px-4 py-12 sm:px-6">
    <div className="mb-8 flex items-center justify-between gap-4">
      <h1 className="text-3xl font-bold text-primary">Manage available dates</h1>
      <AdminLogout />
    </div>
    <AvailabilityCalendar adminMode initialUnavailableDates={unavailableDates} />
  </main>
}
