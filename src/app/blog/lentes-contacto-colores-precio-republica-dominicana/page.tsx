export const revalidate = 300

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { getEntrega } from '@/lib/delivery-times'
import { ENVIO_GRATIS_DESDE, ENVIO_INTERIOR, ENVIO_SANTO_DOMINGO } from '@/lib/shipping'

export const metadata: Metadata = {
  title: 'AIR OPTIX COLORS precio en República Dominicana | ContactGo',
  description: 'Consulta el precio vigente de AIR OPTIX COLORS en República Dominicana. Lentes de color mensuales de Alcon, con información de disponibilidad y entrega.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-contacto-colores-precio-republica-dominicana' },
  openGraph: {
    type: 'article',
    title: 'AIR OPTIX COLORS precio en República Dominicana',
    description: 'Precio actualizado desde el catálogo de ContactGo y opciones de envío a todo el país.',
    url: 'https://www.contactgo.net/blog/lentes-contacto-colores-precio-republica-dominicana',
    siteName: 'ContactGo',
    locale: 'es_DO',
  },
}

async function getAirOptixColors() {
  try {
    const supabase = await createServerSupabaseClient()
    const { data, error } = await supabase
      .from('products')
      .select('id,nombre,slug,precio,marca,tipo,stock,colores_disponibles')
      .eq('slug', 'air-optix-colors-lentes-contacto-color-dominicana')
      .eq('activo', true)
      .or('archivado.is.null,archivado.eq.false')
      .maybeSingle()
    if (error) {
      console.error('[air-optix-colors-guide] Error al consultar producto:', error.message)
      return null
    }
    return data
  } catch (error) {
    console.error('[air-optix-colors-guide] Error inesperado:', error)
    return null
  }
}

export default async function Page() {
  const product = await getAirOptixColors()
  const price = product ? Number(product.precio) : null
  const delivery = product ? getEntrega(product.tipo, product.nombre).etiqueta : 'Consultar disponibilidad'
  const schema = product && price !== null ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nombre,
    brand: { '@type': 'Brand', name: product.marca ?? 'Alcon' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'DOP',
      price: price.toFixed(2),
      availability: Number(product.stock ?? 0) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: 'https://www.contactgo.net/producto/air-optix-colors-lentes-contacto-color-dominicana',
    },
  } : null

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10 pb-24">
        {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">AIR OPTIX COLORS</span>
        </nav>
        <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full">Lentes de color</span>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">AIR OPTIX COLORS: precio y disponibilidad en República Dominicana</h1>
        <p className="text-gray-600 leading-relaxed mb-7">
          AIR OPTIX COLORS de Alcon son lentes de contacto mensuales diseñados para realzar o cambiar la apariencia del color de los ojos. El precio que mostramos se obtiene directamente del catálogo activo de ContactGo para evitar que esta guía conserve importes anteriores.
        </p>

        <section className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="font-bold text-gray-900 text-lg">{product?.nombre ?? 'AIR OPTIX COLORS'}</h2>
              <p className="text-sm text-gray-600 mt-1">Alcon · Lente mensual de color</p>
              <p className="text-xs text-gray-500 mt-1">Entrega estimada: {delivery}</p>
            </div>
            <div className="sm:text-right">
              {price !== null
                ? <p className="text-3xl font-black text-gray-900">RD$\${price.toLocaleString('es-DO')}</p>
                : <p className="font-semibold text-gray-700">Consulta el precio vigente</p>}
              <Link href="/producto/air-optix-colors-lentes-contacto-color-dominicana" className="inline-flex mt-2 bg-teal-600 text-white font-bold px-4 py-2.5 rounded-xl text-sm">Ver producto y colores →</Link>
            </div>
          </div>
        </section>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-2">¿Qué debes saber antes de comprar?</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Es un lente de reemplazo mensual; respeta el calendario de uso indicado por tu especialista.</li>
              <li>Confirma si necesitas una versión con graduación o sin graduación antes de elegir.</li>
              <li>La selección de tonos y parámetros puede variar según la disponibilidad del fabricante.</li>
              <li>Los lentes de contacto requieren una adaptación y una receta apropiada; no elijas parámetros solo por el color.</li>
            </ul>
          </section>
          <section className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
            <h2 className="font-bold text-gray-900 mb-3">Envíos en República Dominicana</h2>
            <ul className="space-y-2 text-sm">
              <li>Gran Santo Domingo: <strong>RD$\${ENVIO_SANTO_DOMINGO.toLocaleString('es-DO')}</strong></li>
              <li>Interior del país: <strong>RD$\${ENVIO_INTERIOR.toLocaleString('es-DO')}</strong></li>
              <li>Gratis desde <strong>RD$\${ENVIO_GRATIS_DESDE.toLocaleString('es-DO')}</strong></li>
            </ul>
            <p className="text-sm mt-3">Los productos disponibles suelen entregarse en 24 a 72 horas, según ubicación y disponibilidad.</p>
            <Link href="/envios-y-entregas" className="text-sm font-semibold text-primary-700 hover:underline mt-3 inline-flex">Ver condiciones de entrega →</Link>
          </section>
          <p className="text-sm text-gray-500">Este artículo se actualiza desde el catálogo activo. Si un color o graduación no aparece en la ficha, consulta disponibilidad antes de realizar tu pedido.</p>
          <Link href="/catalogo" className="inline-flex text-sm font-bold text-primary-700 hover:underline">Ver todos los lentes disponibles →</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
