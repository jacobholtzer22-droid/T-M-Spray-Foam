import Link from 'next/link'
import { config } from '@/lib/config'

export default function CtaBand({ heading }: { heading?: string }) {
  return (
    <section className="border-t-4 border-primary-dark bg-primary-soft">
      <div className="mx-auto grid max-w-page gap-8 px-4 py-16 sm:px-6 md:grid-cols-5 md:items-center md:py-24">
        <div className="md:col-span-3">
          <p className="eyebrow">Free estimate</p>
          <h2 className="mt-2 text-4xl font-bold text-primary-dark md:text-6xl">
            {heading ?? `Ready to get started in ${config.primaryCity}?`}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink">
            Tell us where the building is and what you need done. We will get back to you with a quote.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:col-span-2 md:items-end">
          <Link href="/contact" className="btn">
            Get a Free Estimate
          </Link>
          <a href={`tel:${config.phone}`} className="font-heading text-4xl font-bold tracking-wide text-primary-dark hover:text-accent md:text-5xl">
            {config.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
