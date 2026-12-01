import Link from 'next/link'
import type { Crumb } from '@/lib/schema'

/**
 * Interior page band. Owns the page's single <h1>, which is always derived from
 * config by the page template. Content files start at <h2>. Graphite band with
 * a drawing-sheet grid so every inner page opens the same way.
 */
export default function PageHeader({ title, intro, crumbs }: { title: string; intro?: string; crumbs?: readonly Crumb[] }) {
  return (
    <section className="sheet-grid bg-primary text-on-primary">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 md:py-16">
        {crumbs && crumbs.length > 1 && (
          <nav aria-label="Breadcrumb" className="mb-5 text-sm opacity-80">
            <ol className="flex flex-wrap gap-2">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex gap-2">
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="underline-offset-2 hover:underline">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page">{c.name}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-4xl text-5xl font-bold uppercase leading-[1.02] md:text-7xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg opacity-90">{intro}</p>}
      </div>
    </section>
  )
}
