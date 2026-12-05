export const revalidate = 3600

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Refresh Optive: disponibilidad en República Dominicana — ContactGo',
  description: 'Refresh Optive no figura actualmente en el catálogo activo de ContactGo. Consulta las soluciones multipropósito disponibles y confirma con tu especialista las gotas compatibles con tus lentes.',
  alternates: { canonical: 'https://www.contactgo.net/blog/refresh-optive-precio-republica-dominicana' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'article',
    title: 'Refresh Optive: disponibilidad en República Dominicana',
    description: 'Consulta la disponibilidad actual de productos de cuidado visual en ContactGo.',
    url: 'https://www.contactgo.net/blog/refresh-optive-precio-republica-dominicana',
    siteName: 'ContactGo',
    locale: 'es_DO',
  },
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Refresh Optive</span>
        </nav>
        <span className="inline-flex text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">Disponibilidad de catálogo</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-4">Refresh Optive en República Dominicana: disponibilidad actual</h1>
        <p className="text-sm text-gray-500 mb-7">Información revisada el 4 de diciembre de 2026 · Equipo ContactGo</p>
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-amber-900 text-lg mb-2">Estado actual</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            Refresh Optive no figura actualmente en el catálogo activo de ContactGo. Por eso retiramos el precio anterior y el enlace de compra: no queremos mostrar un importe ni una disponibilidad que no podamos confirmar.
          </p>
        </section>
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>Consulta las soluciones multipropósito que sí están publicadas en el catálogo. Para gotas lubricantes, verifica la compatibilidad con tus lentes y sigue las indicaciones de tu especialista.</p>
          <Link href="/soluciones" className="inline-flex items-center justify-center bg-primary-700 text-white font-semibold rounded-xl px-5 py-3 text-sm">
            Ver soluciones disponibles
          </Link>
          <p className="text-sm text-gray-500">Los productos disponibles suelen entregarse en 24 a 72 horas, según ubicación y disponibilidad.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
