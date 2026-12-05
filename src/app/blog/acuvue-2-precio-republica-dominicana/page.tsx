export const revalidate = 3600

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'ACUVUE 2: disponibilidad en República Dominicana — ContactGo',
  description: 'ACUVUE 2 no figura actualmente en el catálogo activo de ContactGo. Consulta los modelos ACUVUE disponibles, sus precios vigentes y los plazos de entrega.',
  alternates: { canonical: 'https://www.contactgo.net/blog/acuvue-2-precio-republica-dominicana' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'article',
    title: 'ACUVUE 2: disponibilidad en República Dominicana',
    description: 'Consulta la disponibilidad actual de ACUVUE 2 y las alternativas ACUVUE del catálogo de ContactGo.',
    url: 'https://www.contactgo.net/blog/acuvue-2-precio-republica-dominicana',
    siteName: 'ContactGo',
    locale: 'es_DO',
  },
}

export default function Page() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'ACUVUE 2: disponibilidad en República Dominicana',
      description: 'Información de disponibilidad de ACUVUE 2 en el catálogo actual de ContactGo.',
      author: { '@type': 'Organization', name: 'Equipo ContactGo' },
      publisher: { '@type': 'Organization', name: 'ContactGo', url: 'https://www.contactgo.net' },
      datePublished: '2026-07-02',
      dateModified: '2026-12-04',
      url: 'https://www.contactgo.net/blog/acuvue-2-precio-republica-dominicana',
      inLanguage: 'es-DO',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [{
        '@type': 'Question',
        name: '¿Está disponible ACUVUE 2 en ContactGo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ACUVUE 2 no figura actualmente en el catálogo activo de ContactGo. Consulta el catálogo para ver los modelos disponibles y sus precios vigentes.',
        },
      }],
    },
  ]

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link>
          <span>/</span>
          <span className="text-gray-600">ACUVUE 2</span>
        </nav>
        <span className="inline-flex text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">Disponibilidad de catálogo</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-4">ACUVUE 2 en República Dominicana: disponibilidad actual</h1>
        <p className="text-sm text-gray-500 mb-7">Información revisada el 4 de diciembre de 2026 · Equipo ContactGo</p>
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-amber-900 text-lg mb-2">Estado actual</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            ACUVUE 2 no aparece actualmente en el catálogo activo de ContactGo. Por eso retiramos el precio anterior y el enlace de compra: no queremos mostrar un importe ni una disponibilidad que no podamos confirmar.
          </p>
        </section>
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>Si buscas lentes de la línea ACUVUE, puedes consultar los modelos que sí están publicados en nuestro catálogo. El precio y la disponibilidad se muestran en cada ficha y se actualizan desde el catálogo comercial.</p>
          <Link href="/marca/acuvue" className="inline-flex items-center justify-center bg-primary-700 text-white font-semibold rounded-xl px-5 py-3 text-sm">
            Ver modelos ACUVUE disponibles
          </Link>
          <p className="text-sm text-gray-500">El tiempo estimado para productos disponibles suele ser de 24 a 72 horas, según ubicación y disponibilidad. Los modelos especiales pueden requerir un plazo adicional.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
