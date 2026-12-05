export const revalidate = 300

import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import { getEntrega } from '@/lib/delivery-times'
import { ENVIO_GRATIS_DESDE, ENVIO_INTERIOR, ENVIO_SANTO_DOMINGO } from '@/lib/shipping'

type CatalogProduct = {
  id: string
  nombre: string
  slug: string
  precio: number | string
  tipo: string
  marca: string | null
  contenido: string | null
  stock: number | null
}

export const metadata: Metadata = {
  title: '¿Cuánto cuestan los lentes de contacto en RD? Precios actuales | ContactGo',
  description: 'Consulta los precios actuales de lentes de contacto en República Dominicana. Catálogo actualizado de ACUVUE, Air Optix, Biofinity, clariti y más. Envíos a todo el país.',
  alternates: { canonical: 'https://www.contactgo.net/blog/cuanto-cuestan-lentes-contacto-rd' },
  openGraph: {
    type: 'article',
    title: '¿Cuánto cuestan los lentes de contacto en RD?',
    description: 'Precios actuales del catálogo de ContactGo en República Dominicana, actualizados automáticamente desde los productos activos.',
    url: 'https://www.contactgo.net/blog/cuanto-cuestan-lentes-contacto-rd',
    siteName: 'ContactGo',
    locale: 'es_DO',
  },
}

async function getActiveProducts(): Promise<CatalogProduct[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return []

  try {
    const supabase = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    const { data, error } = await supabase
      .from('products')
      .select('id,nombre,slug,precio,tipo,marca,contenido,stock')
      .eq('activo', true)
      .or('archivado.is.null,archivado.eq.false')
      .order('tipo', { ascending: true })
      .order('nombre', { ascending: true })

    if (error) {
      console.error('[blog-price-guide] No se pudo cargar el catálogo:', error.message)
      return []
    }
    return (data ?? []) as CatalogProduct[]
  } catch (error) {
    console.error('[blog-price-guide] Error al consultar el catálogo:', error)
    return []
  }
}

const TYPE_LABELS: Record<string, string> = {
  esferico: 'Esférico',
  torico: 'Tórico',
  multifocal: 'Multifocal',
  color: 'Color',
  solucion: 'Solución',
  gota: 'Gotas',
}

const money = (value: number) => 'RD$' + value.toLocaleString('es-DO')

export default async function Page() {
  const products = await getActiveProducts()
  const prices = products.map(product => Number(product.precio)).filter(Number.isFinite)
  const minPrice = prices.length ? Math.min(...prices) : null
  const maxPrice = prices.length ? Math.max(...prices) : null

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catálogo de lentes de contacto y cuidado visual de ContactGo',
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.nombre,
        brand: product.marca ? { '@type': 'Brand', name: product.marca } : undefined,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'DOP',
          price: Number(product.precio).toFixed(2),
          availability: Number(product.stock ?? 0) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: `https://www.contactgo.net/producto/${product.slug}`,
        },
      },
    })),
  }

  const grouped = ['esferico', 'torico', 'multifocal', 'color', 'solucion', 'gota']
    .map(type => ({ type, label: TYPE_LABELS[type], products: products.filter(product => product.tipo === type) }))
    .filter(group => group.products.length > 0)

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-10 pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Precios de lentes de contacto</span>
        </nav>

        <header className="max-w-3xl mb-8">
          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">Guía de precios · Catálogo en vivo</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">¿Cuánto cuestan los lentes de contacto en República Dominicana?</h1>
          <p className="text-gray-600 leading-relaxed">
            Los precios dependen de la marca, el tipo de lente, la presentación y la graduación. Para evitar mostrar importes antiguos, esta tabla se alimenta del catálogo activo de ContactGo y se actualiza automáticamente cuando cambia el precio de un producto.
          </p>
          {#if false}{/if}
          <p className="text-xs text-gray-400 mt-3">Catálogo consultado en cada actualización de esta página · Precios en pesos dominicanos (DOP)</p>
        </header>

        <section className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-gray-900 mb-2">Rango de precios del catálogo activo</h2>
          {minPrice !== null && maxPrice !== null
            ? <p className="text-sm text-gray-700">Los productos publicados van desde <strong>{money(minPrice)}</strong> hasta <strong>{money(maxPrice)}</strong>. Cada ficha muestra el precio vigente, la presentación, la graduación disponible y el plazo estimado.</p>
            : <p className="text-sm text-gray-700">Consulta el catálogo para ver los precios y la disponibilidad actuales.</p>}
        </section>

        <div className="space-y-8">
          {grouped.map(group => (
            <section key={group.type}>
              <h2 className="font-display text-xl font-bold text-gray-900 mb-3">{group.label}</h2>
              <div className="overflow-x-auto rounded-2xl border border-gray-100">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3 text-left font-semibold text-gray-700">Producto</th>
                      <th className="p-3 text-left font-semibold text-gray-700">Marca</th>
                      <th className="p-3 text-right font-semibold text-gray-700">Precio</th>
                      <th className="p-3 text-left font-semibold text-gray-700">Entrega estimada</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.products.map(product => (
                      <tr key={product.id} className="border-t border-gray-100">
                        <td className="p-3">
                          <Link href={`/producto/${product.slug}`} className="font-semibold text-primary-700 hover:underline">{product.nombre}</Link>
                          {product.contenido && <p className="text-xs text-gray-400 mt-0.5">{product.contenido}</p>}
                        </td>
                        <td className="p-3 text-gray-600">{product.marca ?? '—'}</td>
                        <td className="p-3 text-right font-bold text-gray-900 tabular-nums">{money(Number(product.precio))}</td>
                        <td className="p-3 text-gray-600">{getEntrega(product.tipo, product.nombre).etiqueta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-10 bg-gray-50 border border-gray-100 rounded-2xl p-5">
          <h2 className="font-bold text-gray-900 mb-3">Costos de envío</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>Gran Santo Domingo: <strong>{money(ENVIO_SANTO_DOMINGO)}</strong></li>
            <li>Interior del país: <strong>{money(ENVIO_INTERIOR)}</strong></li>
            <li>Envío gratis en pedidos desde <strong>{money(ENVIO_GRATIS_DESDE)}</strong></li>
          </ul>
          <p className="text-sm text-gray-600 mt-3">Los productos disponibles suelen entregarse en 24 a 72 horas, dependiendo de la ubicación, disponibilidad y tipo de lente. Los multifocales y los modelos tóricos bajo pedido pueden necesitar más tiempo.</p>
          <Link href="/envios-y-entregas" className="inline-flex text-sm font-semibold text-primary-700 hover:underline mt-3">Ver condiciones de envío y entrega →</Link>
        </section>

        <section className="mt-10 space-y-4 text-gray-700 leading-relaxed">
          <h2 className="font-display text-xl font-bold text-gray-900">Qué influye en el precio</h2>
          <p>Los lentes diarios suelen venderse en cajas de 30 unidades; los quincenales y mensuales suelen presentarse en cajas de 6. Los modelos tóricos corrigen el astigmatismo y los multifocales se utilizan para la presbicia, por lo que sus parámetros y disponibilidad pueden ser diferentes.</p>
          <p>El precio mostrado corresponde al producto. El costo de envío se calcula según la dirección y se muestra durante el proceso de compra. Las promociones y la disponibilidad pueden cambiar.</p>
          <h2 className="font-display text-xl font-bold text-gray-900">Cómo elegir el lente correcto</h2>
          <p>Compara siempre la receta completa: esfera (SPH), cilindro (CYL), eje (AXIS), adición (ADD) y curva base cuando aplique. No cambies de marca ni de tipo de lente sin confirmar que los parámetros coinciden con tu prescripción.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/catalogo" className="inline-flex items-center justify-center bg-teal-600 text-white font-bold px-5 py-3 rounded-xl text-sm">Ver catálogo completo</Link>
            <Link href="/receta" className="inline-flex items-center justify-center border border-gray-200 bg-white text-primary-700 font-bold px-5 py-3 rounded-xl text-sm">Revisar mi receta</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
