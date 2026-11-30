'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export function AdminLogout() {
  const router = useRouter()
  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.refresh()
  }
  return <Button type="button" variant="outline" onClick={logout}>Log out</Button>
}
