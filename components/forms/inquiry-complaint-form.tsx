'use client'

import { useId, useState, type FormEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { useSubmitForm } from '@/lib/submit-form'
import { isValidWhatsApp } from '@/lib/validation'
import { Field, FormError, HoneypotField, inputClass, SubmitButton } from './fields'

type Kind = 'inquiry' | 'complaint'

export function InquiryComplaintForm({
  idPrefix = 'inquiry',
  onSent,
}: {
  idPrefix?: string
  onSent?: () => void
}) {
  const groupId = useId()
  const [kind, setKind] = useState<Kind>('inquiry')
  const { send, loading, error, setError } = useSubmitForm(onSent)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name) return setError('Please enter your name.')
    if (!isValidWhatsApp(whatsapp)) {
      return setError('Please enter a phone number with at least 10 digits.')
    }
    if (!message) return setError('Please write your message.')

    void send({
      formType: kind,
      name,
      whatsapp,
      bookingDate: String(data.get('bookingDate') ?? ''),
      message,
      company: String(data.get('company') ?? ''),
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <HoneypotField />
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-medium">What is this about?</legend>
        <div className="grid grid-cols-2 gap-2">
          {(['inquiry', 'complaint'] as const).map((option) => (
            <label
              key={option}
              className={cn(
                'flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-medium capitalize transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/30',
                kind === option
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-input bg-card text-foreground hover:bg-secondary',
              )}
            >
              <input
                type="radio"
                name={`${groupId}-kind`}
                value={option}
                checked={kind === option}
                onChange={() => setKind(option)}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id={`${idPrefix}-name`} label="Your name">
        <Input
          id={`${idPrefix}-name`}
          name="name"
          required
          autoComplete="name"
          className={inputClass}
        />
      </Field>

      <Field id={`${idPrefix}-whatsapp`} label="WhatsApp number">
        <Input
          id={`${idPrefix}-whatsapp`}
          name="whatsapp"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          placeholder="0903 073 4625"
          className={inputClass}
        />
      </Field>

      <Field id={`${idPrefix}-date`} label="Booking date" optional>
        <Input
          id={`${idPrefix}-date`}
          name="bookingDate"
          type="date"
          className={inputClass}
        />
      </Field>

      <Field id={`${idPrefix}-message`} label="Message">
        <Textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          required
          placeholder={
            kind === 'complaint'
              ? 'Tell Efe what went wrong so she can put it right'
              : 'What would you like to know?'
          }
          className="rounded-lg border-input bg-card px-3 py-2.5 text-base md:text-sm"
        />
      </Field>

      <FormError message={error} />
      <SubmitButton loading={loading}>
        {kind === 'complaint' ? 'Send complaint' : 'Send inquiry'}
      </SubmitButton>
    </form>
  )
}
