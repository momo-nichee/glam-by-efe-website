'use client'

import { useState } from 'react'
import { PhotoPlaceholder } from '@/components/site/photo-placeholder'
import { cn } from '@/lib/utils'

const FILTERS = ['All', 'Bridal', 'Guests', 'Classes'] as const
type Filter = (typeof FILTERS)[number]

const ITEMS: { category: Exclude<Filter, 'All'>; label: string }[] = [
  { category: 'Bridal', label: 'Bridal look 1' },
  { category: 'Guests', label: 'Guest glam 1' },
  { category: 'Bridal', label: 'Bridal look 2' },
  { category: 'Classes', label: 'Class session 1' },
  { category: 'Bridal', label: 'Bridal look 3' },
  { category: 'Guests', label: 'Guest glam 2' },
  { category: 'Classes', label: 'Class session 2' },
  { category: 'Bridal', label: 'Bridal look 4' },
  { category: 'Guests', label: 'Guest glam 3' },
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
          <li key={item.label}>
            <PhotoPlaceholder label={`${item.category}: ${item.label}`} />
          </li>
        ))}
      </ul>
    </div>
  )
}
