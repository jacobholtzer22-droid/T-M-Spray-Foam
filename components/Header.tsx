import Link from 'next/link'
import { config } from '@/lib/config'
import MobileMenu from './MobileMenu'
import Phone from './Phone'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

/**
 * Sticky two-tier header. The graphite strip (desktop) carries the base town
 * and the phone; the light bar carries the nav and the one estimate button.
 * On mobile the nav folds into MobileMenu, which closes itself on navigation,
 * and the phone stays in the bar.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-primary-dark text-on-primary md:block">
        <div className="mx-auto flex max-w-page items-center justify-between px-6 py-1.5 text-sm">
          <p className="tracking-wide opacity-90">
            {config.primaryCity}, {config.primaryState}. Serving southern Illinois, St. Louis and Evansville.
          </p>
          <p>
            Call <Phone className="text-on-primary" />
          </p>
        </div>
      </div>
      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <Link href="/" className="whitespace-nowrap font-heading text-xl font-bold uppercase leading-none tracking-wide text-primary-dark sm:text-2xl">
            {config.displayName}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="font-heading text-lg font-bold uppercase tracking-wider text-ink hover:text-accent">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn hidden !min-h-[2.5rem] !px-4 !py-1.5 md:inline-flex">
              Get a Free Estimate
            </Link>
            <Phone className="font-heading text-lg font-bold text-primary-dark md:hidden" />
            <MobileMenu items={NAV} />
          </div>
        </div>
      </div>
    </header>
  )
}
