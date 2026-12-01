/**
 * Four-step estimate process. Steps one to three restate how this site already
 * says a quote works (call or send the form, we look at the building, we quote
 * the job directly). Step four is generic and carries no schedule or promise.
 */
const STEPS = [
  { title: 'Call or send the form', text: 'Tell us the address and what you want insulated, built or taken out.' },
  { title: 'We look at the job', text: 'We arrange a time to see the building, or talk it through by phone.' },
  { title: 'You get a quote', text: 'Every job is quoted directly. There is no rate card.' },
  { title: 'We schedule the work', text: 'Once you say go, we set a day to do the work.' },
]

export default function Process() {
  return (
    <section className="mx-auto max-w-page px-4 py-16 sm:px-6 md:py-24">
      <p className="eyebrow">How it works</p>
      <h2 className="mt-2 text-4xl font-bold text-primary-dark md:text-5xl">From first call to finished job</h2>
      <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="border-t-2 border-primary-dark pt-4">
            <span className="font-heading text-6xl font-bold leading-none text-primary-soft [-webkit-text-stroke:1.5px_var(--c-primary-dark)]">{i + 1}</span>
            <h3 className="mt-3 text-2xl font-bold text-primary-dark">{s.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
