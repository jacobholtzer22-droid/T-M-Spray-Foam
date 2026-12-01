import Link from 'next/link'
import { config } from '@/lib/config'
import Img from './Img'

/**
 * config.images.gallery on a full-dark section: the homepage's guaranteed
 * change of visual treatment. Nothing renders when the list is empty.
 */
/**
 * Deterministic window into config.images.gallery, so every page can show the
 * client's own photographs without the whole site repeating the same six.
 * Same seed always returns the same photos, which keeps the static build stable.
 */
export function galleryWindow(seed: string, count: number): string[] {
  const pool = config.images.gallery
  if (pool.length === 0) return []
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  const start = h % pool.length
  return Array.from({ length: Math.min(count, pool.length) }, (_, i) => pool[(start + i) % pool.length] as string)
}

export default function Gallery({ heading = 'Recent Work', images = config.images.gallery }: { heading?: string; images?: readonly string[] }) {
  if (images.length === 0) return null
  // Grid is one 2x2 lead plus fillers; 9 or 5 photos keep every row full.
  const shown = images.length >= 9 ? images.slice(0, 9) : images.length >= 5 ? images.slice(0, 5) : images
  return (
    <section className="sheet-grid bg-primary-dark text-on-primary">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow !text-on-primary opacity-70">Job photos</p>
            <h2 className="mt-2 text-4xl font-bold md:text-5xl">{heading}</h2>
          </div>
          <Link href="/gallery" className="font-heading text-lg font-bold uppercase tracking-wider underline-offset-4 hover:underline">
            See every photo
          </Link>
        </div>
        <div className="mt-10 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] lg:auto-rows-[15rem] lg:grid-cols-4">
          {shown.map((name, i) => (
            <figure key={name} className={`overflow-hidden rounded-site ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <Img
                name={name}
                sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className="h-full w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
