'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function AdminLogin() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    const password = new FormData(event.currentTarget).get('password')
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!response.ok) throw new Error((await response.json()).error || 'Login failed.')
      router.refresh()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return <form onSubmit={submit} className="flex flex-col gap-4">
    <label htmlFor="admin-password" className="text-sm font-medium">Password</label>
    <Input id="admin-password" name="password" type="password" autoComplete="current-password" required className="h-11" />
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="submit" disabled={loading} className="h-11">{loading ? 'Checking…' : 'Log in'}</Button>
  </form>
}
