import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { NAV_LINKS, SITE } from '@/lib/site'
import { Logo } from './logo'
import { WhatsAppButton } from './whatsapp-button'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 pb-28 sm:px-6 md:grid-cols-3 md:pb-24">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/80">
            Elegant bridal makeup in GRA, Benin City. Book your date early.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <h2 className="text-base font-semibold">Find Efe</h2>
          <p className="flex items-start gap-2 text-primary-foreground/85">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            GRA, Benin City
          </p>
          <p className="text-primary-foreground/85">
            WhatsApp:{' '}
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              {SITE.whatsappDisplay}
            </a>
          </p>
          <WhatsAppButton variant="onDark" className="mt-1 w-fit" />
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <h2 className="text-base font-semibold">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {[...NAV_LINKS, { href: '/book', label: 'Book now' }].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-primary-foreground/85 underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15 px-4 py-4 text-center text-xs text-primary-foreground/70">
        © {new Date().getFullYear()} Glam by Efe · GRA, Benin City, Nigeria
        <p className="mt-1">Demo project. The business and images are fictional samples.</p>
      </div>
    </footer>
  )
}
