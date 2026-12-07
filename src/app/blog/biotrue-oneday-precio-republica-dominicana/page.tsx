export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import PrecioVivo from '@/components/ui/PrecioVivo'
export const metadata: Metadata = {
  title: 'Biotrue ONEday: disponibilidad y alternativas en ContactGo', description: 'Biotrue ONEday ya no forma parte del catálogo activo de ContactGo. Consulta las alternativas diarias disponibles y sus precios vigentes.',
  alternates: { canonical: 'https://www.contactgo.net/blog/biotrue-oneday-precio-republica-dominicana' },
  openGraph: { type: 'article', title: 'Biotrue® ONEday: disponibilidad y alternativas', description: 'Biotrue ONEday ya no forma parte del catálogo activo de ContactGo. Consulta las alternativas diarias disponibles y sus precios vigentes.', url: 'https://www.contactgo.net/blog/biotrue-oneday-precio-republica-dominicana', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/biotrue-oneday-precio-republica-dominicana.webp', width: 1200, height: 630, alt: 'Biotrue® ONEday: disponibilidad y alternativas' }] },
}
export default function Page() {
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"Biotrue ONEday: disponibilidad y alternativas en ContactGo","description":"Biotrue ONEday está archivado y no forma parte del catálogo activo de ContactGo. Consulta alternativas diarias disponibles y sus precios vigentes.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-06-28","dateModified":"2026-12-05","url":"https://www.contactgo.net/blog/biotrue-oneday-precio-republica-dominicana","inLanguage":"es-DO"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Biotrue ONEday está disponible en ContactGo?","acceptedAnswer":{"@type":"Answer","text":"No. Biotrue ONEday está archivado y no aparece en el catálogo activo de ContactGo. Por eso no publicamos un precio vigente ni ofrecemos compra directa."}},{"@type":"Question","name":"¿Qué alternativas diarias hay disponibles?","acceptedAnswer":{"@type":"Answer","text":"Puedes consultar 1-DAY ACUVUE MOIST y clariti 1 day. Sus precios y disponibilidad se muestran en las fichas del catálogo."}}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">Biotrue ONEday: disponibilidad</span></div>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Biotrue ONEday: disponibilidad y alternativas en ContactGo</h1>
    <p className="text-sm text-gray-500 mb-6">Información revisada el 5 de diciembre de 2026.</p>
    <p>Biotrue ONEday de Bausch+Lomb fue una línea de lentes de contacto desechables diarios. Actualmente está archivada y no aparece en el catálogo activo de ContactGo.</p>
    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 my-6">
      <h2 className="font-display text-xl font-bold text-gray-900 mb-2">Disponibilidad actual</h2>
      <p>Este producto no está publicado para compra. Retiramos su precio anterior y el enlace de compra para evitar mostrar información desactualizada.</p>
    </section>
    <section className="my-8">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Alternativas diarias en el catálogo activo</h2>
      <div className="space-y-3">
        <Link href="/producto/1-day-acuvue-moist-lentes-contacto-diarios-dominicana" className="flex items-center justify-between rounded-xl border border-gray-100 p-4 hover:border-primary-200">
          <span className="font-semibold">1-DAY ACUVUE MOIST 30u</span><span className="font-black"><PrecioVivo slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /></span>
        </Link>
        <Link href="/producto/clariti-1-day-lentes-contacto-diarios-dominicana" className="flex items-center justify-between rounded-xl border border-gray-100 p-4 hover:border-primary-200">
          <span className="font-semibold">clariti 1 day 30u</span><span className="font-black"><PrecioVivo slug="clariti-1-day-lentes-contacto-diarios-dominicana" /></span>
        </Link>
      </div>
      <p className="text-sm text-gray-500 mt-3">La elección del lente debe corresponder a tu prescripción y adaptación profesional. Confirma siempre los parámetros en la ficha del producto.</p>
    </section>
    <Link href="/catalogo" className="inline-flex rounded-xl bg-teal-600 text-white font-bold px-5 py-3">Ver catálogo activo</Link>
  </main><Footer /></>)
}
