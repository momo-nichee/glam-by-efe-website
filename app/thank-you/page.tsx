import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WhatsAppButton } from '@/components/site/whatsapp-button'

export const metadata: Metadata = {
  title: 'Thank you',
  robots: { index: false },
}

const MESSAGES: Record<string, { title: string; steps: string[] }> = {
  booking: {
    title: 'Your booking request has been sent',
    steps: [
      'Efe will reply to you on WhatsApp.',
      'You agree the details and the amount together.',
      'Your date is confirmed only after the 70% deposit is paid.',
    ],
  },
  class: {
    title: 'Your class request has been sent',
    steps: [
      'Efe will contact you personally on WhatsApp.',
      'She will go through the level, start date and next steps with you.',
    ],
  },
  inquiry: {
    title: 'Your inquiry has been sent',
    steps: ['Efe will reply to you on WhatsApp.'],
  },
  complaint: {
    title: 'Your complaint has been sent',
    steps: ['Efe will read it and reply to you on WhatsApp.'],
  },
  urgent_date_request: {
    title: 'Your urgent date request has been sent',
    steps: ['Efe will review your request and reply to you on WhatsApp.'],
  },
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const { type } = await searchParams
  const message = MESSAGES[type ?? ''] ?? {
    title: 'Thank you, your message has been sent',
    steps: ['Efe will reply to you on WhatsApp.'],
  }

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24">
      <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
        <CheckCircle2 aria-hidden="true" className="size-9" />
      </span>
      <h1 className="mt-6 text-3xl font-bold text-balance sm:text-4xl">{message.title}</h1>
      <h2 className="mt-8 text-lg font-semibold text-primary">What happens next</h2>
      <ul className="mt-3 flex flex-col gap-2 text-muted-foreground">
        {message.steps.map((step) => (
          <li key={step} className="leading-relaxed">
            {step}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <WhatsAppButton />
        <Button
          nativeButton={false}
          render={<Link href="/" />}
          variant="outline"
          className="h-11 rounded-full px-6 font-semibold"
        >
          Back to home
        </Button>
      </div>
    </section>
  )
}
