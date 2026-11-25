import Link from 'next/link'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Glam by Efe, home"
      className="flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      <span
        aria-hidden="true"
        className={
          inverted
            ? 'flex size-9 items-center justify-center rounded-full bg-primary-foreground font-heading text-lg font-bold text-primary'
            : 'flex size-9 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-primary-foreground'
        }
      >
        G
      </span>
      <span
        className={
          inverted
            ? 'font-heading text-lg font-bold tracking-tight text-primary-foreground'
            : 'font-heading text-lg font-bold tracking-tight text-primary'
        }
      >
        Glam by Efe
      </span>
    </Link>
  )
}
