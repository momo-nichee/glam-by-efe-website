export const SITE = {
  name: 'Glam by Efe',
  tagline: 'Bridal makeup artist in GRA, Benin City',
  location: 'GRA, Benin City, Nigeria',
  whatsappDisplay: '0903 073 4625',
  whatsappUrl: 'https://wa.me/2349030734625',
} as const

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/bridal', label: 'Bridal' },
  { href: '/classes', label: 'Classes' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const

export const CLASS_LEVELS = [
  {
    level: 'Beginner',
    price: '₦80,000',
    duration: '3 months',
    blurb: 'For those starting their makeup journey.',
  },
  {
    level: 'Intermediate',
    price: '₦120,000',
    duration: '2 months',
    blurb: 'For those who already know the basics.',
  },
  {
    level: 'Mastery',
    price: '₦180,000',
    duration: '3 months',
    blurb: 'For those ready to take their craft further.',
  },
] as const

export type ClassLevel = (typeof CLASS_LEVELS)[number]['level']
