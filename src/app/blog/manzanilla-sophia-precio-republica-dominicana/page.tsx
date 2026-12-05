export const revalidate = 3600

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Manzanilla Sophia: disponibilidad en ContactGo — República Dominicana',
  description: 'Manzanilla Sophia está archivada y no se encuentra actualmente en el catálogo activo de ContactGo. Consulta soluciones multipropósito disponibles para el cuidado de tus lentes.',
  alternates: { canonical: 'https://www.contactgo.net/blog/manzanilla-sophia-precio-republica-dominicana' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'article',
    title: 'Manzanilla Sophia: disponibilidad actual',
    description: 'Estado de disponibilidad del producto en el catálogo de ContactGo.',
    url: 'https://www.contactgo.net/blog/manzanilla-sophia-precio-republica-dominicana',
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
          <span className="text-gray-600">Manzanilla Sophia</span>
        </nav>
        <span className="inline-flex text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">Producto archivado</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-4">Manzanilla Sophia: disponibilidad actual</h1>
        <p className="text-sm text-gray-500 mb-7">Información revisada el 4 de diciembre de 2026 · Equipo ContactGo</p>
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-amber-900 text-lg mb-2">Estado del producto</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            Manzanilla Sophia está archivada y no se encuentra actualmente en el catálogo activo de ContactGo. Retiramos el precio anterior y los enlaces de compra para evitar mostrar información desactualizada.
          </p>
        </section>
        <p className="text-gray-700 leading-relaxed mb-5">
          No utilices productos o preparados oculares sin confirmar que son adecuados para tus ojos. Si usas lentes de contacto, consulta con tu oftalmólogo u optometrista antes de aplicar gotas o soluciones.
        </p>
        <Link href="/soluciones" className="inline-flex items-center justify-center bg-primary-700 text-white font-semibold rounded-xl px-5 py-3 text-sm">
          Ver soluciones disponibles
        </Link>
      </main>
      <Footer />
    </>
  )
}
