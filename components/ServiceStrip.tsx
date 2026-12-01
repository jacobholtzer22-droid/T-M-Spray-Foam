import Link from 'next/link'
import { config } from '@/lib/config'

/** Dark one-line service index under the hero: every service, one tap each. */
export default function ServiceStrip() {
  return (
    <nav aria-label="Services" className="bg-primary text-on-primary">
      <ul className="mx-auto flex max-w-page flex-wrap px-4 sm:px-6">
        {config.services.map((s) => (
          <li key={s.slug} className="border-r border-primary-dark last:border-r-0">
            <Link
              href={`/services/${s.slug}`}
              className="block px-4 py-3.5 font-heading text-lg font-bold uppercase tracking-wider hover:text-primary-soft hover:underline md:px-5"
            >
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
