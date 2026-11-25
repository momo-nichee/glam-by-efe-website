import { CalendarHeart, HeartHandshake, WalletCards } from 'lucide-react'

const POINTS = [
  {
    icon: CalendarHeart,
    title: 'Book early',
    text: 'Dates fill quickly, so send your date as soon as you have it.',
  },
  {
    icon: HeartHandshake,
    title: 'Short notice',
    text: 'Bridal requests under 14 days are reviewed personally by Efe.',
  },
  {
    icon: WalletCards,
    title: '70% deposit',
    text: 'A 70% deposit of the agreed amount confirms your date.',
  },
]

export function HowBookingWorks() {
  return (
    <section aria-labelledby="how-booking" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 id="how-booking" className="text-2xl font-bold sm:text-3xl">
          How booking works
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 leading-relaxed text-primary-foreground/85">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
