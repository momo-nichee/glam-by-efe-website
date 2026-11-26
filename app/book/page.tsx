import type { Metadata } from 'next'
import { BookingForm } from '@/components/forms/booking-form'
import { PageHero, Section } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Book Efe',
  description:
    'Send your event date and details to Glam by Efe. Your date is confirmed only after the 70% deposit.',
}

const NEXT_STEPS = [
  'Efe reads your request and replies to you on WhatsApp.',
  'You agree the details and the amount together.',
  'You pay the 70% deposit of the agreed amount.',
  'Your date is confirmed after the deposit is paid.',
]

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; date?: string }>
}) {
  const { service, date } = await searchParams
  return (
    <>
      <PageHero eyebrow="Book" title="Send your date to Efe">
        Fill in the form and Efe will reply on WhatsApp.
      </PageHero>
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <BookingForm defaultService={service ?? ''} defaultEventDate={date ?? ''} />
          </div>
          <aside
            aria-labelledby="what-next"
            className="rounded-2xl border border-primary/20 bg-secondary p-6 lg:sticky lg:top-24"
          >
            <h2 id="what-next" className="text-xl font-bold text-primary">
              What happens next
            </h2>
            <ol className="mt-4 flex flex-col gap-4">
              {NEXT_STEPS.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Bridal requests under 14 days away are reviewed personally by Efe.
            </p>
          </aside>
        </div>
      </Section>
    </>
  )
}
