import type { Metadata } from 'next'
import { MapPin, Plane } from 'lucide-react'
import { PageHero, Section } from '@/components/site/page-hero'
import { PhotoPlaceholder } from '@/components/site/photo-placeholder'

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
          <PhotoPlaceholder label="Portrait of Efe" />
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
