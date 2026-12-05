export const revalidate = 3600

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Proclear Sphere vs Biofinity: disponibilidad en República Dominicana — ContactGo',
  description: 'Proclear Sphere no figura actualmente en el catálogo activo de ContactGo. Consulta alternativas disponibles y precios vigentes en las fichas de producto.',
  alternates: { canonical: 'https://www.contactgo.net/blog/proclear-vs-biofinity-comparacion-rd' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'article',
    title: 'Proclear Sphere vs Biofinity: disponibilidad actual',
    description: 'Información de catálogo actualizada para evitar precios y enlaces de productos no disponibles.',
    url: 'https://www.contactgo.net/blog/proclear-vs-biofinity-comparacion-rd',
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
          <span className="text-gray-600">Proclear Sphere</span>
        </nav>
        <span className="inline-flex text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">Disponibilidad de catálogo</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-4">Proclear Sphere vs Biofinity: disponibilidad actual en ContactGo</h1>
        <p className="text-sm text-gray-500 mb-7">Información revisada el 4 de diciembre de 2026 · Equipo ContactGo</p>
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-amber-900 text-lg mb-2">Estado actual</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            Proclear Sphere está archivado y no figura actualmente en el catálogo activo de ContactGo. Por eso retiramos el precio anterior y los enlaces de compra. No debes interpretar esos importes como precios vigentes.
          </p>
        </section>
        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>Si buscas lentes mensuales de CooperVision, consulta Biofinity o Avaira Vitality. Si necesitas una alternativa multifocal, revisa los modelos activos y confirma que coincidan con tu receta y adaptación.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/producto/biofinity-lentes-contacto-mensuales-coopervision-dominicana" className="inline-flex items-center justify-center bg-primary-700 text-white font-semibold rounded-xl px-5 py-3 text-sm">Ver Biofinity</Link>
            <Link href="/producto/avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" className="inline-flex items-center justify-center border border-gray-200 text-primary-700 font-semibold rounded-xl px-5 py-3 text-sm">Ver Avaira Vitality</Link>
          </div>
          <p className="text-sm text-gray-500">Los productos disponibles suelen entregarse en 24 a 72 horas, según ubicación y disponibilidad. Los modelos multifocales o tóricos pueden requerir plazos especiales.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
