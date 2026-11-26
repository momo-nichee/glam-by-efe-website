import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Crown, GraduationCap, CalendarCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HowBookingWorks } from '@/components/site/how-booking-works'
import { Section } from '@/components/site/page-hero'
import { WhatsAppButton } from '@/components/site/whatsapp-button'

const FEATURED = [
  {
    src: '/images/bridal-1.jpg',
    alt: 'Bride in a coral traditional headpiece and coral beads with smoky eyes and plum lipstick.',
  },
  {
    src: '/images/bridal-2.jpg',
    alt: 'Bride in profile with a coral traditional headpiece and beads, red lipstick and defined eyes.',
  },
  {
    src: '/images/bridal-3.jpg',
    alt: 'Bride in a white veil and lace dress with natural, softly defined makeup.',
  },
]

const CARDS = [
  {
    href: '/bridal',
    icon: Crown,
    title: 'Bridal',
    text: 'See what is included and how to secure your wedding date.',
  },
  {
    href: '/classes',
    icon: GraduationCap,
    title: 'Classes',
    text: 'Learn makeup with Efe at Beginner, Intermediate or Mastery level.',
  },
  {
    href: '/book',
    icon: CalendarCheck,
    title: 'Book',
    text: 'Send your date and details. Efe replies on WhatsApp.',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-secondary/80 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Bridal makeup · GRA, Benin City
            </p>
            <h1 className="text-4xl font-bold text-balance text-foreground sm:text-5xl lg:text-6xl">
              Your wedding date, booked early
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
              Elegant, warm and confident bridal makeup by Efe. Send your date today
              and she will reply to you on WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<Link href="/book" />}
                className="h-12 rounded-full px-7 text-base font-semibold"
              >
                Book your date
                <ArrowRight aria-hidden="true" />
              </Button>
              <WhatsAppButton variant="outline" className="h-12 px-7 text-base" />
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-md md:aspect-[5/6]">
            <Image
              src="/images/hero.jpg"
              alt="Close-up of a bridal makeup look with gold shimmer eyeshadow, defined brows and a deep red lip, worn with a burgundy gele headwrap and a coral bead necklace"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <HowBookingWorks />

      <Section
        title="Featured work"
        intro="A few of Efe’s looks."
      >
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {FEATURED.map((item, index) => (
            <div
              key={item.src}
              className={`relative overflow-hidden rounded-2xl ${index === 2 ? 'col-span-2 aspect-[16/10] md:col-span-1 md:aspect-[4/5]' : 'aspect-[4/5]'}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button
            nativeButton={false}
            render={<Link href="/portfolio" />}
            variant="outline"
            className="h-11 rounded-full border-primary/40 px-6 text-primary hover:bg-secondary"
          >
            View full portfolio
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <ul className="grid gap-4 md:grid-cols-3">
          {CARDS.map(({ href, icon: Icon, title, text }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
