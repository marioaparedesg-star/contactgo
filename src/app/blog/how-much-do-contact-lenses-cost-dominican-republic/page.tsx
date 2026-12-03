export const dynamic = 'force-dynamic'
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import BlogCatalogPrice from '@/components/blog/BlogCatalogPrice'

const meta: BlogMeta = {
  slug: 'how-much-do-contact-lenses-cost-dominican-republic',
  title: 'How Much Do Contact Lenses Cost in the Dominican Republic?',
  h1: 'How much do contact lenses cost in the Dominican Republic?',
  description: 'A current catalog-based price guide by lens type. Prices are shown per product box and may change when the catalog is updated.',
  publishedAt: '2026-09-10',
  readMinutes: 5,
  category: 'Para turistas',
  faq: [
    { q: 'What currency are prices listed in?', a: 'Dominican pesos (RD$/DOP). If you\u2019re paying with a foreign card, your bank will convert at the current exchange rate at checkout.' },
    { q: 'Are prices per box or per pair?', a: 'Prices are per box, which typically contains multiple lenses (30 for dailies, 6 for biweekly/monthly) — enough for one or more months of use depending on your prescription.' },
    { q: 'Does delivery cost extra?', a: 'Yes, delivery is calculated separately based on your location — typically a flat fee added at checkout, with faster delivery in Santo Domingo and Santiago.' },
  ],
  relatedSlugs: [
    'contact-lenses-dominican-republic-tourist-guide',
    'cuanto-cuesta-usar-lentes-contacto-al-ano-rd',
    'best-contact-lens-brands-dominican-republic-guide',
  ],
}

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://www.contactgo.net/blog/${meta.slug}` },
  openGraph: { title: meta.h1, description: meta.description, url: `https://www.contactgo.net/blog/${meta.slug}`, type: 'article', locale: 'es_DO', siteName: 'ContactGo' },
  keywords: 'contact lens prices dominican republic, how much are contacts DR, contact lens cost punta cana',
}

export default function Page() {
  return (
    <BlogArticle meta={meta}>
      <p>If you\u2019re trying to budget for contact lenses while visiting or living in the Dominican Republic, here\u2019s a real pricing breakdown by category, with prices displayed from the live ContactGo catalog.</p>

      <h2>Daily disposable lenses</h2>
      <p>A box of 30 lenses is commonly used for daily replacement. Current catalog examples: 1-DAY ACUVUE Moist — <strong><BlogCatalogPrice slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /></strong>; clariti 1 day — <strong><BlogCatalogPrice slug="clariti-1-day-lentes-contacto-diarios-dominicana" /></strong>.</p>

      <h2>Biweekly lenses</h2>
      <p>For biweekly replacement, ACUVUE Oasys is listed in a box of 6. Current catalog price: <strong><BlogCatalogPrice slug="acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" /></strong>.</p>

      <h2>Monthly lenses</h2>
      <p>Monthly options in the catalog include Avaira Vitality — <strong><BlogCatalogPrice slug="avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" /></strong>, Biofinity — <strong><BlogCatalogPrice slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" /></strong>, and Air Optix HydraGlyde — <strong><BlogCatalogPrice slug="air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" /></strong>.</p>

      <h2>Astigmatism (toric) lenses</h2>
      <p>Toric options include ACUVUE Oasys for Astigmatism — <strong><BlogCatalogPrice slug="acuvue-oasys-for-astigmatism-lentes-toricos-dominicana" /></strong>, Biofinity Toric — <strong><BlogCatalogPrice slug="biofinity-toric-lentes-astigmatismo-coopervision-dominicana" /></strong>, and Avaira Vitality Toric — <strong><BlogCatalogPrice slug="avaira-vitality-toric-lentes-astigmatismo-dominicana" /></strong>. Special parameters may require a longer lead time.</p>

      <h2>Multifocal lenses (for presbyopia)</h2>
      <p>Multifocal options currently listed include Air Optix HydraGlyde Multifocal — <strong><BlogCatalogPrice slug="air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana" /></strong> and Biofinity Multifocal — <strong><BlogCatalogPrice slug="biofinity-multifocal-lentes-presbicia-coopervision-dominicana" /></strong>.</p>

      <h2>Cosmetic color lenses</h2>
      <p>Air Optix COLORS is listed as a box of 2 lenses. Current catalog price: <strong><BlogCatalogPrice slug="air-optix-colors-lentes-contacto-color-dominicana" /></strong>.</p>

      <h2>Solution and accessories</h2>
      <p>Opti-Free PureMoist is listed in the catalog at <strong><BlogCatalogPrice slug="opti-free-puremoist-solucion-multiproposito-dominicana" /></strong>. Check the product page for the current presentation and use instructions.</p>

      <h2>Delivery</h2>
      <p>Delivery is calculated separately based on your location, added at checkout — generally fastest and most affordable within Santo Domingo and Santiago.</p>

      <p>Want an exact quote for your specific prescription and brand preference? Message us on WhatsApp at <strong>+1 (809) 694-2268</strong> or browse the <Link href="/catalogo">full catalog</Link> with live pricing.</p>
    </BlogArticle>
  )
}
