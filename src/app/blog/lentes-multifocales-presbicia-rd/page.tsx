export const revalidate = 300

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export const metadata: Metadata = {
  title: 'Lentes multifocales para presbicia en RD: modelos y precios vigentes | ContactGo',
  description: 'Compara los lentes de contacto multifocales activos en ContactGo y consulta sus precios actuales. Entrega estimada de 1 a 5 días para multifocales; los modelos tóricos bajo pedido pueden requerir 25 a 45 días.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-multifocales-presbicia-rd' },
  openGraph: {
    type: 'article',
    title: 'Lentes multifocales para presbicia en República Dominicana',
    description: 'Modelos activos, precios vigentes y tiempos de entrega de lentes multifocales en ContactGo.',
    url: 'https://www.contactgo.net/blog/lentes-multifocales-presbicia-rd',
    siteName: 'ContactGo',
    locale: 'es_DO',
  },
}

const formatPrice = (value: number) => `RD$${value.toLocaleString('es-DO')}`

export default async function Page() {
  const supabase = await createServerSupabaseClient()
  const { data } = await supabase
    .from('products')
    .select('nombre, slug, precio, tipo')
    .eq('activo', true)
    .or('archivado.is.null,archivado.eq.false')
    .ilike('nombre', '%multifocal%')
    .order('precio', { ascending: true })

  const products = (data ?? []) as Array<{ nombre: string; slug: string; precio: number | string; tipo: string | null }>
  const items = products.map((product) => ({
    ...product,
    price: Number(product.precio),
    toric: /toric|tórico/i.test(product.nombre),
  })).filter((product) => Number.isFinite(product.price) && product.price > 0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Lentes multifocales disponibles en ContactGo',
    itemListElement: items.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.nombre,
        url: `https://www.contactgo.net/producto/${product.slug}`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'DOP',
          price: product.price,
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  }

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="max-w-4xl mx-auto px-4 py-12 pb-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Lentes multifocales</span>
        </nav>
        <span className="inline-flex text-xs font-semibold text-primary-700 bg-primary-50 px-3 py-1 rounded-full">Guía de compra</span>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">Lentes multifocales para presbicia en República Dominicana</h1>
        <p className="text-gray-600 leading-relaxed mb-8">
          Los lentes multifocales permiten corregir visión de cerca, intermedia y lejos. El modelo adecuado depende de tu receta, adición (ADD), graduación y adaptación. Consulta siempre con tu profesional de la salud visual antes de elegir.
        </p>

        <section className="mb-10">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900">Modelos multifocales del catálogo activo</h2>
              <p className="text-sm text-gray-500 mt-1">Precios consultados directamente del catálogo de ContactGo</p>
            </div>
          </div>
          {items.length ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {items.map((product) => (
                <article key={product.slug} className="border border-gray-200 rounded-2xl p-5 bg-white">
                  <h3 className="font-bold text-gray-900">{product.nombre}</h3>
                  <p className="text-2xl font-black text-gray-900 mt-2">{formatPrice(product.price)}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {product.toric ? 'Multifocal tórico · plazo especial estimado de 25 a 45 días' : 'Multifocal · plazo estimado de 1 a 5 días'}
                  </p>
                  <Link href={`/producto/${product.slug}`} className="inline-flex mt-4 text-sm font-semibold text-primary-700 hover:underline">Ver producto y graduaciones →</Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-4">No hay modelos multifocales publicados actualmente. Consulta el catálogo para ver la disponibilidad más reciente.</p>
          )}
        </section>

        <section className="space-y-5 text-gray-700 leading-relaxed mb-10">
          <h2 className="font-display text-2xl font-bold text-gray-900">¿Cómo elegir un lente multifocal?</h2>
          <p>La elección depende de la graduación para lejos, la adición para cerca, el diseño del lente, la comodidad y la adaptación. No sustituyas un modelo por otro solo por precio: las marcas y diseños pueden tener parámetros diferentes.</p>
          <p>Si además tienes astigmatismo, puede que necesites un diseño multifocal tórico. Proclear Multifocal Toric es un modelo de pedido especial; confirma la receta y el plazo antes de comprar.</p>
          <h2 className="font-display text-2xl font-bold text-gray-900">Plazos de entrega</h2>
          <p>Los multifocales suelen requerir de 1 a 5 días. Los modelos tóricos bajo pedido pueden tardar de 25 a 45 días. La entrega estándar para otros productos disponibles es de 24 a 72 horas, según destino y disponibilidad.</p>
          <p>El envío cuesta RD$250 en Santo Domingo y RD$350 en el interior; es gratis en pedidos desde RD$8,000.</p>
        </section>

        <section id="faq" className="border-t border-gray-200 pt-8">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Preguntas frecuentes</h2>
          <div className="space-y-3">
            <details className="border border-gray-200 rounded-xl p-4">
              <summary className="font-semibold cursor-pointer">¿Cuánto cuestan los lentes multifocales en ContactGo?</summary>
              <p className="text-sm text-gray-600 mt-3">Los precios se muestran en cada ficha de producto y se consultan desde el catálogo activo para evitar publicar importes desactualizados.</p>
            </details>
            <details className="border border-gray-200 rounded-xl p-4">
              <summary className="font-semibold cursor-pointer">¿Cuánto tarda la entrega?</summary>
              <p className="text-sm text-gray-600 mt-3">Los multifocales suelen tardar de 1 a 5 días. Los tóricos multifocales de pedido especial pueden requerir de 25 a 45 días.</p>
            </details>
            <details className="border border-gray-200 rounded-xl p-4">
              <summary className="font-semibold cursor-pointer">¿Puedo comprar multifocales sin receta?</summary>
              <p className="text-sm text-gray-600 mt-3">Necesitas una receta vigente y los parámetros específicos para lentes de contacto. Una receta de gafas no sustituye la adaptación de lentes de contacto.</p>
            </details>
          </div>
        </section>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/multifocales" className="inline-flex items-center justify-center bg-primary-700 text-white font-semibold rounded-xl px-5 py-3 text-sm">Ver multifocales disponibles</Link>
          <Link href="/contacto" className="inline-flex items-center justify-center border border-gray-200 text-primary-700 font-semibold rounded-xl px-5 py-3 text-sm">Consultar con ContactGo</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
