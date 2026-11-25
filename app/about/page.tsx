import type { Metadata } from 'next'
import { MapPin, Plane } from 'lucide-react'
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
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-2xl font-bold">Efe’s story</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Efe’s story goes here. Share how she started, what she loves about
                makeup and what brides say it feels like to sit in her chair.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Her approach</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Elegant, warm and confident. Efe plans your look with you, plans
                ahead for your date and keeps you updated on WhatsApp the whole way.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <strong className="block">Location</strong>
                  GRA, Benin City, Nigeria
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <Plane aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <strong className="block">Travel</strong>
                  Yes, Efe travels. The client covers the travel fee.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  )
}
