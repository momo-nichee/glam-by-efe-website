import type { Metadata } from 'next'
import { PageHero, Section } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'About Efe',
  description:
    'Meet Efe, bridal makeup artist in GRA, Benin City. 12 years, 850+ brides and 400+ students trained. Efe travels, and the client covers the travel fee.',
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
            <p className="text-base font-semibold tracking-wide text-primary">
              12 years &middot; 850+ brides &middot; 400+ students trained
            </p>

            <p>
              Efe Omoregbe is the artist behind Glam by Efe, a bridal and event
              makeup studio in GRA, Benin City.
            </p>

            <p>
              She picked up her first makeup brush in 2014, after a hired artist
              cancelled on her younger sister&apos;s wedding morning. Efe did the
              makeup herself, and the photos led to her first paid bookings. She
              went on to study Fine and Applied Arts at the University of Benin,
              which still shapes how she thinks about colour, light and skin.
            </p>

            <p>
              Twelve years later, she has done makeup for over 850 brides, from
              traditional Edo coral-bead ceremonies to white weddings. Her
              clients have included Adesuwa Eghosa on her traditional wedding day
              in 2022, and Ehizogie Okunbor for her white wedding in 2023. In
              2024 she was a finalist for Bridal Artist of the Year at the Edo
              Bridal Awards.
            </p>

            <p>
              Efe has also trained more than 400 students through her Beginner,
              Intermediate and Masterclass programmes, and many now run their own
              makeup businesses.
            </p>

            <p>
              She is married with two children, and fits her work around Sunday
              dinners and school runs. Her dream is to open a makeup academy in
              Benin City that trains 1,000 young artists and helps them start
              their own careers.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
