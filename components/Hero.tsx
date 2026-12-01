import Link from 'next/link'
import { config } from '@/lib/config'
import { galleryWindow } from './Gallery'
import Img from './Img'

/**
 * Homepage hero. Owns the page's single <h1>. Split layout: oversized
 * condensed type, both calls to action and a three-line fact sheet on the left;
 * a stack of the client's own photographs on the right. Every word comes from
 * config. With no hero image the photo stack is simply not drawn.
 */
export default function Hero() {
  const h1 = `${config.primaryService.name} in ${config.primaryCity}, ${config.primaryState} and Southern Illinois`
  const hero = config.images.hero
  const pair = galleryWindow('hero', 2)
  const services = config.services.slice(0, 5).map((s) => s.name)

  return (
    <section className="bg-bg">
      <div className="mx-auto grid max-w-page gap-10 px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">Insulation and construction / {config.primaryCity}, Illinois</p>
          <h1 className="mt-4 font-heading text-hero font-bold uppercase text-primary-dark">{h1}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">{config.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn">
              Get a Free Estimate
            </Link>
            <a
              href={`tel:${config.phone}`}
              className="inline-flex min-h-[3rem] items-center justify-center rounded-site border-2 border-primary-dark px-6 py-3 font-heading text-lg font-bold uppercase tracking-wider text-primary-dark hover:bg-primary-soft"
            >
              Call {config.phoneDisplay}
            </a>
          </div>
          <dl className="mt-10 grid gap-x-8 gap-y-4 border-t-2 border-primary-dark pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd className="mt-1 text-base text-ink">
                {config.primaryCity}, {config.primaryState}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Service area</dt>
              <dd className="mt-1 text-base text-ink">Southern Illinois, out to St. Louis, MO and Evansville, IN</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow">Work</dt>
              <dd className="mt-1 text-base text-ink">{services.join(', ')} and more</dd>
            </div>
          </dl>
        </div>
        {hero && (
          <div className="grid grid-cols-2 content-start gap-3 lg:col-span-5">
            <div className="col-span-2 overflow-hidden rounded-site">
              <Img name={hero} priority sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-[4/3] h-full w-full object-cover" />
            </div>
            {pair.map((name) => (
              <div key={name} className="overflow-hidden rounded-site">
                <Img name={name} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/3] h-full w-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
