import type { Faq } from '@/lib/config-schema'

/**
 * Native <details> accordion, no JavaScript. The questions rendered here are the
 * same objects lib/schema.ts turns into FAQPage markup, so visible content and
 * schema cannot drift. Heading sits left, answers right, on wide screens.
 */
export default function FaqAccordion({ faqs, heading = 'Frequently Asked Questions' }: { faqs: readonly Faq[]; heading?: string }) {
  if (faqs.length === 0) return null
  return (
    <section className="mx-auto grid max-w-page gap-8 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="eyebrow">Questions</p>
        <h2 className="mt-2 text-4xl font-bold text-primary-dark md:text-5xl">{heading}</h2>
      </div>
      <div className="lg:col-span-8">
        {faqs.map((f) => (
          <details key={f.q} className="group border-t border-line py-5 last:border-b">
            <summary className="cursor-pointer list-none text-lg font-semibold text-ink marker:content-none">
              <span className="flex items-start justify-between gap-4">
                {f.q}
                <span aria-hidden="true" className="font-heading text-3xl leading-none text-accent transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
