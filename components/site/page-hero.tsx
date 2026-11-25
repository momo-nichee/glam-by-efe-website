import Image from 'next/image'
import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
  image?: { src: string; alt: string }
}) {
  return (
    <section className="border-b border-border/60 bg-gradient-to-b from-secondary/70 to-background">
      <div
        className={
          image
            ? 'mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_20rem] md:py-16'
            : 'mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16'
        }
      >
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-primary uppercase">
            {eyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-bold text-balance text-foreground sm:text-5xl">
            {title}
          </h1>
          {children && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {children}
            </p>
          )}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md md:aspect-[4/5]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 768px) 20rem, 100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export function Section({
  title,
  intro,
  children,
  className = '',
}: {
  title?: string
  intro?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 ${className}`}>
      {title && (
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-balance text-foreground sm:text-3xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
              {intro}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}
