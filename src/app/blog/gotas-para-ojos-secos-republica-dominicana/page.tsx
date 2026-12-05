export const revalidate = 3600

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Gotas para ojos secos en RD: disponibilidad actual — ContactGo',
  description: 'La categoría de gotas lubricantes no tiene productos activos publicados actualmente en ContactGo. Consulta con tu especialista qué gotas son compatibles con tus lentes.',
  alternates: { canonical: 'https://www.contactgo.net/blog/gotas-para-ojos-secos-republica-dominicana' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'article',
    title: 'Gotas para ojos secos en RD: disponibilidad actual',
    description: 'Consulta el estado actual de disponibilidad de gotas lubricantes en ContactGo.',
    url: 'https://www.contactgo.net/blog/gotas-para-ojos-secos-republica-dominicana',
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
          <span className="text-gray-600">Gotas para ojos secos</span>
        </nav>
        <span className="inline-flex text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">Disponibilidad de catálogo</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-4">Gotas para ojos secos en República Dominicana: disponibilidad actual</h1>
        <p className="text-sm text-gray-500 mb-7">Información revisada el 4 de diciembre de 2026 · Equipo ContactGo</p>
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-amber-900 text-lg mb-2">Estado actual</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            Actualmente no tenemos gotas lubricantes activas publicadas en el catálogo de ContactGo. Por eso retiramos los precios y enlaces anteriores de marcas que no podemos confirmar como disponibles.
          </p>
        </section>
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>Si utilizas lentes de contacto, consulta con tu oftalmólogo u optometrista qué fórmula es compatible con tus lentes y con tu condición ocular. No todas las gotas pueden aplicarse con los lentes puestos.</p>
          <p>En el catálogo sí puedes consultar soluciones multipropósito para limpiar, desinfectar y conservar lentes de contacto.</p>
          <Link href="/soluciones" className="inline-flex items-center justify-center bg-primary-700 text-white font-semibold rounded-xl px-5 py-3 text-sm">
            Ver soluciones disponibles
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
