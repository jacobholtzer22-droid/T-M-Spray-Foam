import Link from 'next/link'
import { config } from '@/lib/config'

export default function AreaList({ heading = 'Areas We Serve', exclude }: { heading?: string; exclude?: string }) {
  const areas = config.serviceAreas.filter((a) => a.slug !== exclude)
  if (areas.length === 0) return null
  return (
    <section id="areas" className="bg-surface">
      <div className="mx-auto grid max-w-page gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Service area</p>
          <h2 className="mt-2 text-4xl font-bold text-primary-dark md:text-5xl">{heading}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink">
            Based in {config.primaryCity}, {config.primaryState}. The work runs across southern Illinois, west to St. Louis, Missouri and east to
            Evansville, Indiana. Pick your town for its page.
          </p>
        </div>
        <ul className="grid content-start gap-x-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.slug} className="border-t border-line">
              <Link href={`/areas/${a.slug}`} className="group flex items-baseline justify-between gap-3 py-3.5 text-ink">
                <span className="font-heading text-xl font-bold uppercase tracking-wide group-hover:text-accent">{a.name}</span>
                <span className="text-sm text-muted">{a.state ?? config.primaryState}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
