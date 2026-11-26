'use client'

import type { FormEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CLASS_LEVELS } from '@/lib/site'
import { useSubmitForm } from '@/lib/submit-form'
import { isPastDate, isValidIsoDate, isValidWhatsApp } from '@/lib/validation'
import { Field, FormError, HoneypotField, inputClass, NativeSelect, SubmitButton, useToday } from './fields'

export function ClassRequestForm({
  level,
  onLevelChange,
}: {
  level: string
  onLevelChange: (level: string) => void
}) {
  const today = useToday()
  const { send, loading, error, setError } = useSubmitForm()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()
    const startDate = String(data.get('startDate') ?? '')

    if (!name) return setError('Please enter your name.')
    if (!isValidWhatsApp(whatsapp)) {
      return setError('Please enter a phone number with at least 10 digits.')
    }
    if (!isValidIsoDate(startDate) || isPastDate(startDate)) {
      return setError('Please choose a start date that is today or later.')
    }

    void send({
      formType: 'class',
      level,
      name,
      whatsapp,
      startDate,
      message: String(data.get('message') ?? '').trim(),
      company: String(data.get('company') ?? ''),
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <HoneypotField />
      <Field id="class-level" label="Class level">
        <NativeSelect
          id="class-level"
          name="level"
          required
          value={level}
          onChange={(e) => onLevelChange(e.target.value)}
        >
          <option value="" disabled>
            Choose a level
          </option>
          {CLASS_LEVELS.map((item) => (
            <option key={item.level} value={item.level}>
              {item.level} · {item.price} · {item.duration}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <Field id="class-name" label="Your name">
        <Input
          id="class-name"
          name="name"
          required
          autoComplete="name"
          className={inputClass}
        />
      </Field>

      <Field id="class-whatsapp" label="WhatsApp number">
        <Input
          id="class-whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          placeholder="0903 073 4625"
          className={inputClass}
        />
      </Field>

      <Field id="class-start" label="Preferred start date">
        <Input
          id="class-start"
          name="startDate"
          type="date"
          required
          min={today}
          className={inputClass}
        />
      </Field>

      <Field id="class-message" label="Message" optional>
        <Textarea
          id="class-message"
          name="message"
          rows={4}
          placeholder="Tell Efe a little about your experience and goals"
          className="rounded-lg border-input bg-card px-3 py-2.5 text-base md:text-sm"
        />
      </Field>

      <FormError message={error} />
      <SubmitButton loading={loading}>Send class request</SubmitButton>
      <p className="text-center text-xs text-muted-foreground">We only use your details to reply to your request.</p>
    </form>
  )
}
