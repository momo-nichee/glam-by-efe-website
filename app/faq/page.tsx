import type { Metadata } from 'next'
import Link from 'next/link'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { PageHero, Section } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers about booking early, travel, makeup classes, preparing for your appointment and confirming your date with Glam by Efe.',
}

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered" />
      <Section>
        <Accordion className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-4">
          <AccordionItem value="early">
            <AccordionTrigger className="text-base font-semibold">How early should I book?</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              Book as soon as you have your date, because popular dates fill up.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="travel">
            <AccordionTrigger className="text-base font-semibold">Do you travel?</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              Yes, Efe travels. The client covers the travel fee.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="teach">
            <AccordionTrigger className="text-base font-semibold">Do you teach makeup?</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              Yes. See the{' '}
              <Link href="/classes" className="font-semibold text-primary underline underline-offset-4">
                Classes page
              </Link>
              .
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="prepare">
            <AccordionTrigger className="text-base font-semibold">What do I need to prepare?</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              Come with clean, moisturised skin and no makeup. Wear a top that opens at the
              front, and bring photos of looks you like.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="confirmed">
            <AccordionTrigger className="text-base font-semibold">When is my date confirmed?</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              Your date is confirmed after the 70% deposit is paid.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>
    </>
  )
}
