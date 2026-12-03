import type { Metadata } from 'next'
import Image from 'next/image'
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
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/efe.png"
              alt="Efe Omoregbe, bridal makeup artist"
              fill
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 pt-16 pb-6">
              <p className="text-sm font-semibold text-white">Glam by Efe, GRA, Benin City</p>
            </div>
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
