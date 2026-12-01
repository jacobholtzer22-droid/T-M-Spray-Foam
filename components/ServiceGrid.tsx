import Link from 'next/link'
import { config } from '@/lib/config'
import { galleryWindow } from './Gallery'
import Img from './Img'

interface Props {
  heading?: string
  /** Hide one service (used on service pages to show "other services"). */
  exclude?: string
}

type Svc = (typeof config.services)[number]

function photoFor(s: Svc): string | null {
  return s.image ?? s.galleryImages[0] ?? galleryWindow(s.slug, 1)[0] ?? null
}

/**
 * Photo service cards. When all seven services are listed, spray foam leads as
 * one wide card and the other six sit in a 3-up grid; on "other services" the
 * leftover set is a plain 3-up grid. Each card is one link.
 */
export default function ServiceGrid({ heading = 'Our Services', exclude }: Props) {
  const services = config.services.filter((s) => s.slug !== exclude)
  if (services.length === 0) return null
  const lead = !exclude && services.length === 7 ? services[0] : undefined
  const rest = lead ? services.slice(1) : services
  const leadPhoto = lead ? photoFor(lead) : null

  return (
    <section className="mx-auto max-w-page px-4 py-16 sm:px-6 md:py-24">
      <p className="eyebrow">What we do</p>
      <h2 className="mt-2 text-4xl font-bold text-primary-dark md:text-5xl">{heading}</h2>

      {lead && (
        <Link
          href={`/services/${lead.slug}`}
          className="group mt-10 grid overflow-hidden rounded-site border border-line bg-surface md:grid-cols-5"
        >
          {leadPhoto && (
            <div className="overflow-hidden md:col-span-3">
              <Img name={leadPhoto} sizes="(min-width: 768px) 60vw, 100vw" className="aspect-[4/3] h-full w-full object-cover md:aspect-auto" />
            </div>
          )}
          <div className="flex flex-col justify-center p-6 md:col-span-2 md:p-10">
            <p className="eyebrow">Lead service</p>
            <h3 className="mt-2 text-3xl font-bold text-primary-dark md:text-4xl">{lead.name}</h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{lead.shortDescription}</p>
            <span className="mt-6 font-heading text-lg font-bold uppercase tracking-wider text-accent-dark group-hover:underline">
              See spray foam details
            </span>
          </div>
        </Link>
      )}

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((s) => {
          const photo = photoFor(s)
          return (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-site border border-line bg-surface">
                {photo && (
                  <div className="overflow-hidden">
                    <Img name={photo} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="aspect-[3/2] w-full object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl font-bold text-primary-dark group-hover:text-accent">{s.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{s.shortDescription}</p>
                  {/* No price, no label: nothing is published, so nothing is shown. */}
                  {s.priceFrom !== null && <p className="mt-3 text-sm font-semibold text-ink">From ${s.priceFrom}</p>}
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
