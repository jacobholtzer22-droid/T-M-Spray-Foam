/**
 * "Which kind of foam" explainer. General trade knowledge only, worded as
 * "typically". It makes no claim about what T&M has installed, which products
 * it uses, or what any job costs.
 */
const TYPES = [
  {
    name: 'Open-cell foam',
    text: 'Typically soft and light, it expands a great deal and is often used inside walls and attic roof decks where the goal is sealing air leaks and quieting a room.',
  },
  {
    name: 'Closed-cell foam',
    text: 'Typically denser and more rigid, it is often chosen for roofs, pole barns, metal buildings and spots that need extra strength or moisture resistance.',
  },
  {
    name: 'Injection foam',
    text: 'Typically pumped into closed wall cavities through small holes, so an existing house can be insulated without opening the walls.',
  },
]

export default function FoamTypes() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-page gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Spray foam basics</p>
          <h2 className="mt-2 text-4xl font-bold text-primary-dark md:text-5xl">Which kind of foam fits the building?</h2>
          <p className="mt-4 text-base leading-relaxed text-ink">
            Spray foam is a liquid that is sprayed onto a surface and expands into a solid layer, filling gaps that sheet insulation leaves open.
            The right type depends on the building and what you want it to do, and that is settled at the estimate.
          </p>
        </div>
        <dl className="lg:col-span-7">
          {TYPES.map((t, i) => (
            <div key={t.name} className="grid gap-2 border-t-2 border-primary-dark py-6 sm:grid-cols-12 sm:gap-6">
              <dt className="flex items-baseline gap-3 sm:col-span-5">
                <span className="font-heading text-xl font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-2xl font-bold text-primary-dark">{t.name}</span>
              </dt>
              <dd className="text-base leading-relaxed text-muted sm:col-span-7">{t.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
