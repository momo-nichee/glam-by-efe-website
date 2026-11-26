'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const FILTERS = ['All', 'Bridal', 'Guests', 'Classes'] as const
type Filter = (typeof FILTERS)[number]
type Category = Exclude<Filter, 'All'>

const ITEMS: { category: Category; src: string; alt: string }[] = [
  { category: 'Bridal', src: '/images/bridal-2.jpg', alt: 'Bride in profile with a coral traditional headpiece and beads, red lipstick and defined eyes.' },
  { category: 'Bridal', src: '/images/bridal-1.jpg', alt: 'Bride in a coral traditional headpiece and coral beads with smoky eyes and plum lipstick.' },
  { category: 'Bridal', src: '/images/hero.jpg', alt: 'Bridal makeup look featured by Glam by Efe.' },
  { category: 'Bridal', src: '/images/bridal-3.jpg', alt: 'Bride in a white veil and lace dress with natural, softly defined makeup.' },
  { category: 'Bridal', src: '/images/bridal-4.jpg', alt: 'Bride in red traditional attire and a coral beaded crown with warm eye makeup and brown lipstick.' },
  { category: 'Guests', src: '/images/guest-1.jpg', alt: 'Guest with curly hair, green glitter eyeshadow and a gold sequined top.' },
  { category: 'Guests', src: '/images/guest-2.jpg', alt: 'Smiling guest in a blue gele with purple smoky eye makeup.' },
  { category: 'Guests', src: '/images/guest-3.jpg', alt: 'Guest in a purple gele and lace outfit with soft purple eye makeup.' },
  { category: 'Classes', src: '/images/class-1.jpg', alt: 'Model with warm copper eyeshadow, defined brows and a glossy pink lip, wearing a silver-grey gele headwrap and a coral bead necklace.' },
  { category: 'Classes', src: '/images/process-1.jpg', alt: 'A makeup artist applies eyeliner to a client during a makeup session.' },
]

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = ITEMS.filter((item) => filter === 'All' || item.category === filter)

  return (
    <div>
      <div role="group" aria-label="Filter portfolio" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={cn(
              'h-10 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
              filter === option
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-input bg-card text-foreground hover:bg-secondary',
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3" aria-live="polite">
        {visible.map((item) => (
          <li key={item.src}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 50vw"
                className="object-cover"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
