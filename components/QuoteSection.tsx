import ContactForm from '@/components/ContactForm'
import { config } from '@/lib/config'

/** Short quote block for ad landing pages. Reuses the sealed contact form unchanged. */
export default function QuoteSection() {
  return (
    <section id="quote" aria-labelledby="quote-heading" className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
      <p className="eyebrow">Free estimate</p>
      <h2 id="quote-heading" className="mt-2 text-3xl font-bold text-primary-dark md:text-4xl">
        Get a free quote
      </h2>
      <p className="mb-5 mt-2 text-ink">
        Tell us about the job and we will get back to you. Prefer to talk? Call{' '}
        <a href={`tel:${config.phone}`} className="font-semibold text-primary">
          {config.phoneDisplay}
        </a>
        .
      </p>
      <ContactForm />
    </section>
  )
}
