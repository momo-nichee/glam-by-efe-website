import type { Metadata } from 'next'
import { MapPin } from 'lucide-react'
import { InquiryComplaintForm } from '@/components/forms/inquiry-complaint-form'
import { PageHero, Section } from '@/components/site/page-hero'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Send an inquiry or complaint to Glam by Efe, or chat with Efe on WhatsApp at 0903 073 4625. Based in GRA, Benin City.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to Efe" />
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <h2 className="mb-5 text-2xl font-bold">Inquiry or complaint</h2>
            <InquiryComplaintForm idPrefix="contact" />
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-primary/20 bg-secondary p-6">
            <h2 className="text-xl font-bold text-primary">Prefer WhatsApp?</h2>
            <p className="text-muted-foreground">
              Message Efe directly on {SITE.whatsappDisplay}.
            </p>
            <WhatsAppButton className="w-full" />
            <p className="mt-2 flex items-start gap-2 text-sm">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              GRA, Benin City, Nigeria
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
