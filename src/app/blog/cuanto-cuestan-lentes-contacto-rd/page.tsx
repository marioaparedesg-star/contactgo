export const revalidate = 300

import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export const metadata: Metadata = {
  title: 'Precios de lentes de contacto en República Dominicana | ContactGo',
  description: 'Consulta los precios vigentes de lentes de contacto en República Dominicana. Catálogo actualizado desde inventario, costos de envío y tiempos estimados de entrega de ContactGo.',
  alternates: { canonical: 'https://www.contactgo.net/blog/cuanto-cuestan-lentes-contacto-rd' },
  openGraph: {
    title: 'Precios de lentes de contacto en República Dominicana — ContactGo',
    description: 'Precios actuales del catálogo ContactGo, costos de envío y tiempos estimados de entrega en RD.',
    url: 'https://www.contactgo.net/blog/cuanto-cuestan-lentes-contacto-rd',
    locale: 'es_DO',
    siteName: 'ContactGo',
    type: 'article',
  },
}

const TIPO_LABEL: Record<string, string> = {
  esferico: 'Esféricos',
  torico: 'Tóricos',
  multifocal: 'Multifocales',
  color: 'De color',
  solucion: 'Soluciones',
  gota: 'Gotas',
}

function money(value: number) {
  return `RD$${Math.round(value).toLocaleString('es-DO')}`
}

export default async function Page() {
  const sb = await createServerSupabaseClient()
  const { data: products } = await sb
    .from('products')
    .select('id,nombre,slug,precio,tipo,marca,contenido')
    .eq('activo', true)
    .or('archivado.is.null,archivado.eq.false')
    .gt('stock', 0)
    .order('tipo')
    .order('precio')

  const items = (products ?? []).filter(p => Number(p.precio) > 0)
  const lastUpdated = new Date().toLocaleDateString('es-DO', {
    timeZone: 'America/Santo_Domingo',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Precios de lentes de contacto en República Dominicana',
    description: 'Catálogo de precios vigentes de lentes de contacto y productos de cuidado en ContactGo.',
    author: { '@type': 'Organization', name: 'Equipo ContactGo', url: 'https://www.contactgo.net/autor/equipo-contactgo' },
    publisher: {
      '@type': 'Organization',
      name: 'ContactGo',
      url: 'https://www.contactgo.net',
      logo: { '@type': 'ImageObject', url: 'https://www.contactgo.net/logo.png' },
    },
    dateModified: new Date().toISOString(),
    mainEntityOfPage: 'https://www.contactgo.net/blog/cuanto-cuestan-lentes-contacto-rd',
    inLanguage: 'es-DO',
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Los precios de ContactGo se mantienen actualizados?',
        acceptedAnswer: { '@type': 'Answer', text: 'Los precios de esta página se consultan directamente del catálogo activo de ContactGo y se actualizan automáticamente.' },
      },
      {
        '@type': 'Question',
        name: '¿Cuánto cuesta el envío?',
        acceptedAnswer: { '@type': 'Answer', text: 'El envío cuesta RD$250 en Santo Domingo y Gran Santo Domingo, RD$350 en el interior y es gratis en compras desde RD$8,000.' },
      },
      {
        '@type': 'Question',
        name: '¿Cuánto tarda la entrega?',
        acceptedAnswer: { '@type': 'Answer', text: 'La mayoría de los productos disponibles se entregan en un estimado de 24 a 72 horas, sujeto al destino y la disponibilidad. Los multifocales pueden requerir de 1 a 5 días y los tóricos de 25 a 45 días.' },
      },
    ],
  }

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, faqSchema]) }} />
      <main className="max-w-5xl mx-auto px-4 py-10 pb-28">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link>
          <span>/</span>
          <span className="text-gray-600">Precios de lentes de contacto</span>
        </nav>

        <header className="max-w-3xl mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-primary-600 mb-2">Guía de compra · Precios RD</p>
          <h1 className="font-display text-3xl md:text-4xl font-black text-gray-900 mb-4">
            ¿Cuánto cuestan los lentes de contacto en República Dominicana?
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Los precios dependen de la marca, el tipo de lente y la presentación. Esta página consulta el catálogo activo de ContactGo para mostrar los importes vigentes, en lugar de publicar comparaciones de mercado que pueden quedar desactualizadas.
          </p>
          <p className="text-xs text-gray-400 mt-3">Catálogo consultado: {lastUpdated}</p>
        </header>

        <section className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Precios vigentes del catálogo</h2>
            <p className="text-sm text-gray-500 mt-1">Los precios se leen directamente de los productos activos y disponibles.</p>
          </div>
          {items.length ? (
            <div className="divide-y divide-gray-100">
              {items.map(product => (
                <div key={product.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <Link href={`/producto/${product.slug || product.id}`} className="font-semibold text-sm text-gray-900 hover:text-primary-600">
                      {product.nombre}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      {product.marca || 'ContactGo'} · {TIPO_LABEL[product.tipo] || 'Cuidado visual'}
                      {product.contenido ? ` · ${product.contenido}` : ''}
                    </p>
                  </div>
                  <p className="font-black text-gray-900 whitespace-nowrap">{money(Number(product.precio))}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="px-5 py-8 text-sm text-gray-500">No pudimos cargar el catálogo en este momento. Consulta los precios directamente en el catálogo.</p>
          )}
        </section>

        <section className="grid md:grid-cols-2 gap-4 mt-8">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
            <h2 className="font-bold text-gray-900 mb-2">Costos de envío</h2>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex justify-between gap-3"><span>Santo Domingo y Gran Santo Domingo</span><strong>RD$250</strong></li>
              <li className="flex justify-between gap-3"><span>Interior del país</span><strong>RD$350</strong></li>
              <li className="flex justify-between gap-3"><span>Compras desde RD$8,000</span><strong>Gratis</strong></li>
            </ul>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
            <h2 className="font-bold text-gray-900 mb-2">Tiempos estimados</h2>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>Productos disponibles: normalmente 24 a 72 horas.</li>
              <li>Multifocales: de 1 a 5 días.</li>
              <li>Tóricos bajo pedido: de 25 a 45 días.</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">El plazo final depende de la ciudad, disponibilidad y coordinación logística. Confirmamos cualquier variación antes del despacho.</p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-teal-50 border border-teal-100 p-6">
          <h2 className="font-bold text-gray-900 mb-2">¿Listo para elegir tus lentes?</h2>
          <p className="text-sm text-gray-700 mb-4">Consulta la ficha de cada producto para revisar sus parámetros, disponibilidad y precio actualizado.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/catalogo" className="bg-teal-600 text-white px-5 py-3 rounded-xl font-bold text-sm">Ver catálogo</Link>
            <Link href="/receta" className="border border-teal-300 text-teal-800 px-5 py-3 rounded-xl font-bold text-sm">Consultar mi receta</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
