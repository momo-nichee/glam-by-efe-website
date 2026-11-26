'use client'

import { useState, type FormEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useSubmitForm } from '@/lib/submit-form'
import { isUnavailableDate, unavailableDateMessage } from '@/lib/availability'
import { requestUrgentDateRequest } from '@/lib/urgent-date-request'
import {
  BOOKING_LOCATIONS,
  BOOKING_SERVICES,
  isPastDate,
  isValidIsoDate,
  isValidWhatsApp,
  needsPersonalContact,
} from '@/lib/validation'
import {
  Field,
  FormError,
  HoneypotField,
  InfoNote,
  inputClass,
  NativeSelect,
  SubmitButton,
  useToday,
} from './fields'

export function BookingForm({ defaultService = '', defaultEventDate = '' }: { defaultService?: string; defaultEventDate?: string }) {
  const [service, setService] = useState(defaultService)
  const [eventDate, setEventDate] = useState(defaultEventDate)
  const [location, setLocation] = useState('')
  const today = useToday()
  const { send, loading, error, setError } = useSubmitForm()

  const personalContact = needsPersonalContact(service, eventDate)
  const isClass = service === 'Makeup class'
  const unavailable = isUnavailableDate(eventDate)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()

    if (unavailable) return setError(unavailableDateMessage)
    if (!isValidIsoDate(eventDate) || isPastDate(eventDate)) {
      return setError('Please choose an event date that is today or later.')
    }
    if (!name) return setError('Please enter your name.')
    if (!isValidWhatsApp(whatsapp)) {
      return setError('Please enter a phone number with at least 10 digits.')
    }

    void send({
      formType: 'booking',
      service,
      eventDate,
      location,
      venue: String(data.get('venue') ?? '').trim(),
      name,
      whatsapp,
      notes: String(data.get('notes') ?? '').trim(),
      company: String(data.get('company') ?? ''),
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate={false}>
      <HoneypotField />
      <Field id="service" label="Service">
        <NativeSelect
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {BOOKING_SERVICES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <Field id="eventDate" label="Event date">
        <Input
          id="eventDate"
          name="eventDate"
          type="date"
          required
          min={today}
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          className={inputClass}
        />
      </Field>

      {unavailable && (
        <div className="flex flex-col items-start gap-3" aria-live="polite">
          <p className="text-sm leading-relaxed text-muted-foreground">{unavailableDateMessage}</p>
          <button type="button" className="h-11 rounded-full bg-primary px-6 font-semibold text-primary-foreground" onClick={() => requestUrgentDateRequest(eventDate)}>Talk to Efe urgently</button>
        </div>
      )}

      {!unavailable && personalContact && (
        <InfoNote>
          {isClass
            ? 'Efe will contact you personally about your class.'
            : 'Your date is less than 14 days away, so Efe will review your request and contact you personally.'}
        </InfoNote>
      )}

      {!unavailable && <>
      <Field id="location" label="Where should Efe do your makeup?">
        <NativeSelect
          id="location"
          name="location"
          required
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="" disabled>
            Choose a location
          </option>
          {BOOKING_LOCATIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <Field
        id="venue"
        label="Venue"
        optional
        hint={
          location === 'My location'
            ? 'Efe travels. The client covers the travel fee.'
            : undefined
        }
      >
        <Input
          id="venue"
          name="venue"
          autoComplete="off"
          placeholder="Hotel, hall or address"
          className={inputClass}
        />
      </Field>

      <Field id="name" label="Your name">
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          className={inputClass}
        />
      </Field>

      <Field id="whatsapp" label="WhatsApp number">
        <Input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          placeholder="0903 073 4625"
          className={inputClass}
        />
      </Field>

      <Field id="notes" label="Notes" optional>
        <Textarea
          id="notes"
          name="notes"
          rows={4}
          placeholder="Anything Efe should know about your look or day"
          className="rounded-lg border-input bg-card px-3 py-2.5 text-base md:text-sm"
        />
      </Field>

      <FormError message={error} />
      {!unavailable && <SubmitButton loading={loading}>Send booking request</SubmitButton>}
      <p className="text-center text-xs text-muted-foreground">
        Sending this form does not confirm your date. A date is confirmed only after the
        70% deposit is paid.
      </p>
      </>}
      <p className="text-center text-xs text-muted-foreground">We only use your details to reply to your request.</p>
    </form>
  )
}
