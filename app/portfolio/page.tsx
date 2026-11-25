import type { Metadata } from 'next'
import { PageHero, Section } from '@/components/site/page-hero'
import { PortfolioGrid } from '@/components/site/portfolio-grid'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Bridal, guest and class photos from Glam by Efe in Benin City.',
}

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Looks by Efe">
        Filter by bridal, guests or classes. Real photos will replace the placeholders.
      </PageHero>
      <Section>
        <PortfolioGrid />
      </Section>
    </>
  )
}
