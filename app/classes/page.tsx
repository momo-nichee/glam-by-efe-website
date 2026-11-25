import type { Metadata } from 'next'
import { ClassesSection } from '@/components/site/classes-section'
import { PageHero, Section } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Makeup Classes',
  description:
    'Learn makeup with Efe in Benin City. Beginner (₦80,000, 3 months), Intermediate (₦120,000, 2 months) and Mastery (₦180,000, 3 months) classes.',
}

export default function ClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Classes"
        title="Learn makeup with Efe"
        image={{
          src: '/images/class-1.jpg',
          alt: 'Model with warm copper eyeshadow, defined brows and a glossy pink lip, wearing a silver-grey gele headwrap and a coral bead necklace',
        }}
      >
        Choose the level that fits where you are now, then send a request below.
      </PageHero>
      <Section>
        <ClassesSection />
      </Section>
    </>
  )
}
