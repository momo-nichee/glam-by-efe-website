import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { PageHero, Section } from '@/components/site/page-hero'
import { AvailabilityCalendar } from '@/components/site/availability-calendar'

export const metadata: Metadata = {
  title: 'Bridal Makeup',
  description:
    'Bridal makeup by Efe in GRA, Benin City. See what is included and how to secure your wedding date with a 70% deposit.',
}

const INCLUDED = [
  'Bridal makeup for your wedding day',
  'A look planned with you, using photos of styles you like',
  'Replies and planning on WhatsApp',
  'Makeup at Efe’s studio in GRA, or at your location (client covers the travel fee)',
]

const STEPS = [
  { title: 'Send your date', text: 'Fill in the booking form with your date and details.' },
  { title: 'Efe replies on WhatsApp', text: 'She confirms the details and the agreed amount with you.' },
  { title: 'Pay the 70% deposit to confirm', text: 'Your date is confirmed only after the deposit is paid.' },
  { title: 'Glam on the day', text: 'Relax while Efe gets you ready to walk in confident.' },
]

const FAQ = [
  {
    q: 'How early should I book?',
    a: 'As soon as you have your date. Popular dates fill up.',
  },
  {
    q: 'What if my wedding is less than 14 days away?',
    a: 'Bridal requests under 14 days are reviewed personally by Efe, who will contact you directly.',
  },
  {
    q: 'When is my date confirmed?',
    a: 'Your date is confirmed after the 70% deposit of the agreed amount is paid.',
  },
  {
    q: 'Can Efe come to my venue?',
    a: 'Yes, Efe travels. The client covers the travel fee.',
  },
]

export default function BridalPage() {
  return (
    <>
      <PageHero eyebrow="Bridal" title="Bridal makeup by Efe">
        Soft, polished and made to last through your whole day. Send your date early so
        Efe can plan with you.
      </PageHero>

      <Section title="The bridal package" intro="Your exact amount is agreed with Efe on WhatsApp after you send your date.">
        <div className="grid items-start gap-8 md:grid-cols-2">
          <ul className="flex flex-col gap-3">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-2">
            <div className="relative row-span-2 overflow-hidden rounded-xl">
              <Image
                src="/images/bridal-1.jpg"
                alt="Bride in a coral traditional headpiece and coral beads with smoky eyes and plum lipstick."
                fill
                sizes="(min-width: 768px) 20vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-xl">
              <Image
                src="/images/bridal-2.jpg"
                alt="Bride in profile with a coral traditional headpiece and beads, red lipstick and defined eyes."
                fill
                sizes="(min-width: 768px) 12vw, 30vw"
                className="object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-xl">
              <Image
                src="/images/bridal-3.jpg"
                alt="Bride in a white veil and lace dress with natural, softly defined makeup."
                fill
                sizes="(min-width: 768px) 12vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Check available dates">
        <AvailabilityCalendar />
      </Section>

      <section className="bg-secondary/60">
        <Section title="Four steps to your wedding glam">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </Section>
      </section>

      <Section title="Bridal questions">
        <Accordion className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-4">
          {FAQ.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="text-base font-semibold">{item.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 text-center">
          <Button
            nativeButton={false}
            render={<Link href="/book" />}
            className="h-12 rounded-full px-8 text-base font-semibold"
          >
            Book your bridal date
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </>
  )
}
