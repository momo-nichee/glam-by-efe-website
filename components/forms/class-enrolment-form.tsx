'use client'

import { useState, type FormEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Field, FormError, HoneypotField, inputClass, useToday } from './fields'

const FEES: Record<string, string> = {
  Beginner: 'N80,000',
  Intermediate: 'N120,000',
  Masterclass: 'N180,000',
}

export function ClassEnrolmentForm({ level }: { level: string }) {
  const today = useToday()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    const data = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/enrol/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          level,
          startDate: data.get('startDate'),
          company: data.get('company'),
        }),
      })
      const result = await response.json()
      if (!response.ok || typeof result.authorization_url !== 'string') {
        throw new Error(result.error || 'We could not start your payment. Please try again.')
      }
      window.location.assign(result.authorization_url)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not start your payment. Please try again.')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <HoneypotField />
      <Field id="enrolment-name" label="Full name">
        <Input id="enrolment-name" name="name" required autoComplete="name" className={inputClass} />
      </Field>
      <Field id="enrolment-email" label="Email">
        <Input id="enrolment-email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field id="enrolment-phone" label="WhatsApp number">
        <Input id="enrolment-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="0903 073 4625" className={inputClass} />
      </Field>
      <Field id="enrolment-level" label="Level">
        <Input id="enrolment-level" value={level} readOnly className={inputClass} />
      </Field>
      <Field id="enrolment-start-date" label="Preferred start date">
        <Input id="enrolment-start-date" name="startDate" type="date" required min={today} className={inputClass} />
      </Field>
      <p className="text-xl font-bold text-foreground">Fee: {FEES[level]}</p>
      <FormError message={error} />
      <p className="text-sm leading-relaxed text-muted-foreground">If Efe cannot offer you a place, your payment is refunded in full.</p>
      <Button type="submit" disabled={loading} className="h-12 w-full rounded-full text-base font-semibold">{loading ? 'Starting payment…' : 'Continue to payment'}</Button>
      <p className="text-center text-xs text-muted-foreground">Test mode: no real money is charged</p>
    </form>
  )
}
