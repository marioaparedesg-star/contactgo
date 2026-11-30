import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import { getBlogProduct, formatBlogPrice } from '@/lib/precios-blog'

export const dynamic = 'force-dynamic'
const PRODUCT_SLUG = 'air-optix-colors-lentes-contacto-color-dominicana'
const ARTICLE_URL = 'https://www.contactgo.net/blog/air-optix-colors-precio-republica-dominicana'
const PRODUCT_URL = `https://www.contactgo.net/producto/${PRODUCT_SLUG}`
const safeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')

export async function generateMetadata(): Promise<Metadata> {
  const product = await getBlogProduct(PRODUCT_SLUG)
  const description = `Consulta el precio vigente de ${product?.nombre ?? 'Air Optix COLORS'} en ContactGo. Presentación, colores y disponibilidad actualizados desde el catálogo.`
  return {
    title: 'Air Optix COLORS: precio vigente en RD | ContactGo',
    description,
    alternates: { canonical: ARTICLE_URL },
    openGraph: { type: 'article', title: 'Air Optix COLORS: precio vigente en República Dominicana', description, url: ARTICLE_URL, siteName: 'ContactGo', locale: 'es_DO' },
  }
}

export default async function Page() {
  const product = await getBlogProduct(PRODUCT_SLUG)
  const price = product ? formatBlogPrice(product.precio) : null
  const colors = product?.colores_disponibles ?? []
  const title = 'Air Optix COLORS: precio en República Dominicana'
  const faq = [
    { q: '¿Cuánto cuestan los Air Optix COLORS en República Dominicana?', a: product ? `El precio actual publicado en ContactGo es ${price} por ${product.contenido?.toLowerCase() ?? 'caja'}. Se consulta directamente desde el catálogo.` : 'Consulta el precio vigente directamente en la ficha del producto de ContactGo.' },
    { q: '¿Qué colores están disponibles?', a: colors.length ? `La ficha del producto muestra actualmente: ${colors.join(', ')}. Confirma disponibilidad en el catálogo.` : 'Los colores disponibles se muestran en la ficha del producto.' },
    { q: '¿Cada cuánto se reemplazan?', a: `La ficha del producto indica reemplazo ${product?.reemplazo?.toLowerCase() ?? 'según indicación del fabricante'}. Sigue siempre las instrucciones del fabricante y de tu profesional de salud visual.` },
    { q: '¿Necesito receta para usar lentes de contacto de color?', a: 'Los lentes de contacto, incluso los cosméticos sin graduación, requieren evaluación y adaptación profesional. Utilízalos con una prescripción y orientación vigentes.' },
  ]
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: 'Información del producto y precio vigente consultado desde el catálogo de ContactGo.', author: { '@type': 'Organization', name: 'Equipo editorial ContactGo' }, publisher: { '@type': 'Organization', name: 'ContactGo', url: 'https://www.contactgo.net', logo: { '@type': 'ImageObject', url: 'https://www.contactgo.net/logo.png' } }, datePublished: '2026-07-02', dateModified: new Date().toISOString().slice(0, 10), mainEntityOfPage: ARTICLE_URL, url: ARTICLE_URL, inLanguage: 'es-DO' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.contactgo.net' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.contactgo.net/blog' }, { '@type': 'ListItem', position: 3, name: title, item: ARTICLE_URL }] },
  ]
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schemas) }} />
      <main className="max-w-3xl mx-auto px-4 py-10 pb-20">
        <nav aria-label="Ruta de navegación" className="mb-5 text-xs text-gray-500"><Link href="/">Inicio</Link> / <Link href="/blog">Blog</Link> / <span>Air Optix COLORS</span></nav>
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-primary-700">Guía de producto · Alcon</p>
        <h1 className="mb-4 text-3xl font-black leading-tight text-gray-900 md:text-4xl">{title}</h1>
        <p className="mb-7 text-sm leading-relaxed text-gray-600">Consulta la presentación, los colores publicados y el precio que figura actualmente en el catálogo de ContactGo. El importe se obtiene de la ficha del producto y no de un precio escrito manualmente en este artículo.</p>
        <section className="mb-8 rounded-2xl border border-gray-200 p-5">
          <h2 className="mb-3 text-xl font-bold text-gray-900">Precio actual en ContactGo</h2>
          {product ? <><p className="mb-1 text-3xl font-black text-gray-900">{price}</p><p className="mb-4 text-sm text-gray-600">{product.contenido ?? 'Presentación según ficha'} · Reemplazo {product.reemplazo?.toLowerCase() ?? 'según indicación del fabricante'}</p><Link href={PRODUCT_URL} className="inline-flex rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700">Ver producto y disponibilidad</Link></> : <p className="text-sm text-gray-600">No pudimos consultar el precio ahora. Revisa la ficha del producto para ver el importe y disponibilidad actuales.</p>}
        </section>
        <section className="mb-8"><h2 className="mb-3 text-xl font-bold text-gray-900">Colores publicados en el catálogo</h2>{colors.length ? <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{colors.map(color => <li key={color} className="rounded-lg border border-gray-100 px-3 py-2 text-sm text-gray-700">{color}</li>)}</ul> : <p className="text-sm text-gray-600">Consulta los colores y variantes en la ficha del producto.</p>}</section>
        <section className="mb-8"><h2 className="mb-3 text-xl font-bold text-gray-900">Características y uso</h2><p className="mb-3 text-sm leading-relaxed text-gray-700">{product?.descripcion ?? 'Air Optix COLORS es una línea de lentes de contacto cosméticos de Alcon. Consulta la ficha del fabricante para sus especificaciones.'}</p><p className="text-sm leading-relaxed text-gray-700">La presentación, el reemplazo y las opciones deben confirmarse en la ficha actual. No elijas lentes únicamente por su color o precio: los lentes cosméticos también requieren evaluación y adaptación profesional.</p></section>
        <section className="mb-8"><h2 className="mb-4 text-xl font-bold text-gray-900">Preguntas frecuentes</h2><div className="space-y-3">{faq.map(item => <details key={item.q} className="rounded-xl border border-gray-200 p-4"><summary className="cursor-pointer font-semibold text-gray-900">{item.q}</summary><p className="mt-3 text-sm leading-relaxed text-gray-700">{item.a}</p></details>)}</div></section>
        <p className="mb-8 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">Información general: no sustituye una evaluación, adaptación ni indicación de un profesional de la salud visual. Sigue las instrucciones del fabricante y de tu profesional.</p>
        <p className="text-sm"><Link href="/blog" className="font-semibold text-primary-700 hover:underline">← Volver al blog</Link></p>
      </main>
      <Footer />
    </>
  )
}
