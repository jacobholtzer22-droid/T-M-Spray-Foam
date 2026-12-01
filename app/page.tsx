import type { Metadata } from 'next'
import AreaList from '@/components/AreaList'
import Credentials from '@/components/Credentials'
import CtaBand from '@/components/CtaBand'
import FaqAccordion from '@/components/FaqAccordion'
import FoamTypes from '@/components/FoamTypes'
import Gallery from '@/components/Gallery'
import Hero from '@/components/Hero'
import JsonLd from '@/components/JsonLd'
import Process from '@/components/Process'
import Reviews from '@/components/Reviews'
import ServiceStrip from '@/components/ServiceStrip'
import ServiceGrid from '@/components/ServiceGrid'
import { config } from '@/lib/config'
import { loadContent, readFrontmatter } from '@/lib/content'
import { faqPage, localBusiness, organization, website } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const CONTENT = 'home.mdx'

export function generateMetadata(): Metadata {
  const fm = readFrontmatter(CONTENT)
  return buildMetadata({ kind: 'home', path: '/', description: fm.description, image: fm.image }).metadata
}

export default async function HomePage() {
  const { content } = await loadContent(CONTENT)
  return (
    <>
      <JsonLd data={localBusiness()} />
      <JsonLd data={organization()} />
      <JsonLd data={website()} />
      <JsonLd data={faqPage(config.faqs)} />

      <Hero />
      <Credentials className="mx-auto max-w-page px-4 pb-6 sm:px-6" />
      <ServiceStrip />
      <ServiceGrid />
      <FoamTypes />
      <div className="mx-auto grid max-w-page gap-4 px-4 pb-8 pt-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <p className="eyebrow lg:col-span-3 lg:pt-14">About the work</p>
        <article className="max-w-3xl lg:col-span-9">{content}</article>
      </div>
      <Process />
      <Gallery images={config.images.gallery.slice(0, 9)} />
      <AreaList />
      <Reviews />
      <FaqAccordion faqs={config.faqs} />
      <CtaBand />
    </>
  )
}
