import type { Metadata } from 'next'
import { PageHero, Section } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'About Efe',
  description:
    'Meet Efe, bridal makeup artist in GRA, Benin City. Efe travels, and the client covers the travel fee.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Meet Efe">
        The artist behind Glam by Efe.
      </PageHero>

      <Section>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div
            aria-hidden="true"
            className="relative flex aspect-[4/5] w-full items-end overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-accent p-8"
          >
            <div className="absolute -top-16 -right-16 size-56 rounded-full bg-primary-foreground/10" />
            <div className="absolute top-1/3 -left-12 size-40 rounded-full bg-primary-foreground/10" />
            <p className="relative text-3xl font-bold text-primary-foreground">
              Glam by Efe
              <span className="mt-1 block text-sm font-medium tracking-[0.2em] text-primary-foreground/80 uppercase">
                GRA, Benin City
              </span>
            </p>
          </div>
          <div className="flex flex-col gap-5 leading-relaxed text-muted-foreground">
            <p>Glam by Efe is a bridal and event makeup studio in GRA, Benin City. Efe specializes in traditional Edo bridal looks and modern white wedding makeup, plus glam for bridesmaids, family and guests. Every look is built around the client&apos;s skin, outfit and photos.</p>
            <p>Efe also teaches. Her Beginner, Intermediate and Masterclass programmes take students from skin preparation to bridal work and running a makeup business.</p>
            <p>Planning a wedding? Send your date early. Efe replies personally on WhatsApp, and your date is confirmed once your 70% deposit is paid. She travels, and the client covers the travel fee.</p>
          </div>
        </div>
      </Section>
    </>
  )
}
