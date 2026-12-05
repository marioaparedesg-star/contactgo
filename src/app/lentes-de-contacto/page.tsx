import type { Metadata } from 'next'
import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import ProductCard from '@/components/shop/ProductCard'

export const revalidate = 300

// canonical agregado
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.contactgo.net/lentes-de-contacto' },
  title: 'Catálogo de Lentes de Contacto en RD | ContactGo',
  description: 'Explora lentes esféricos, tóricos, multifocales y de color de marcas ACUVUE, Air Optix, Biofinity y más. Entrega estimada de 24 a 72 horas para productos disponibles, con plazos especiales para otros modelos.',
  openGraph: {
    title: 'Catálogo de Lentes de Contacto — ContactGo',
    description: 'Explora el catálogo activo de lentes de contacto en República Dominicana.',
    url: 'https://www.contactgo.net/lentes-de-contacto',
    siteName: 'ContactGo',
    locale: 'es_DO',
    type: 'website',
  },
}

const SEO_LINKS = [
  { href: '/catalogo?tipo=esferico', label: 'Lentes de contacto para miopía en RD' },
  { href: '/catalogo?tipo=torico', label: 'Lentes de contacto para astigmatismo RD' },
  { href: '/catalogo?tipo=multifocal', label: 'Lentes multifocales dominicana' },
  { href: '/catalogo?tipo=color', label: 'Lentes de colores República Dominicana' },
  { href: '/marca/acuvue', label: 'ACUVUE República Dominicana' },
  { href: '/marca/alcon', label: 'Air Optix RD' },
  { href: '/marca/coopervision', label: 'Biofinity dominicana' },
  { href: '/marca/bausch-lomb', label: 'Bausch+Lomb RD' },
  { href: '/producto/biofinity-lentes-contacto-mensuales-coopervision-dominicana', label: 'Biofinity precio RD' },
  { href: '/producto/acuvue-oasys-lentes-contacto-silicona-hidrogel-dominicana', label: 'Acuvue Oasys dominicana' },
  { href: '/catalogo?tipo=solucion', label: 'Solución para lentes de contacto RD' },
]

export default async function LentesContactoPage() {
  const sb = await createServerSupabaseClient()
  const { data: products } = await sb.from('products')
    .select('id, nombre, slug, precio, imagen_url, tipo, stock, marca, reemplazo, contenido, sph_disponibles, colores_disponibles, activo, archivado')
    .eq('activo', true).gt('stock', 0)
    .in('tipo', ['esferico','torico','multifocal','color'])
    .order('nombre').limit(12)

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Catálogo de lentes de contacto en República Dominicana",
    "description": "Productos de lentes de contacto disponibles en el catálogo activo de ContactGo",
    "url": "https://www.contactgo.net/lentes-de-contacto",
    "numberOfItems": products?.length ?? 0,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-blue-50 to-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-3xl md:text-5xl font-black text-gray-900 mb-4">
              Catálogo de Lentes de Contacto<br />en República Dominicana
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
              Explora lentes esféricos, tóricos, multifocales y de color de marcas ACUVUE, Air Optix, Biofinity, Bausch+Lomb y CooperVision. Los productos disponibles suelen entregarse en 24 a 72 horas; los multifocales requieren de 1 a 5 días y los tóricos bajo pedido, de 25 a 45 días.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/catalogo" className="bg-teal-500 text-white font-bold px-6 py-3 rounded-2xl hover:bg-teal-600 transition-all">Ver catálogo completo</Link>
              <Link href="/receta" className="border-2 border-primary-600 text-primary-600 font-bold px-6 py-3 rounded-2xl hover:bg-teal-50 transition-all">Buscar con mi receta</Link>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Productos disponibles en el catálogo</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-start gap-4">
            {((products ?? []) as unknown as any[]).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 py-10 border-t border-gray-100">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Guía completa de lentes de contacto en República Dominicana</h2>
          <div className="prose prose-gray max-w-none text-sm leading-relaxed space-y-4 text-gray-700">
            <p>Los lentes de contacto son dispositivos médicos de uso frecuente en República Dominicana para corregir problemas visuales como miopía, hipermetropía, astigmatismo y presbicia. ContactGo es una tienda especializada en lentes de contacto en RD, con catálogo en línea y entrega a domicilio.</p>
            <p>En ContactGo encontrarás las principales marcas internacionales: <strong>ACUVUE® de Johnson & Johnson</strong>, ACUVUE® de Johnson & Johnson; <strong>Air Optix® de Alcon</strong>; <strong>Biofinity®, Avaira Vitality® y clariti® de CooperVision</strong>; <strong>Proclear® Multifocal Toric</strong>; y <strong>Bausch+Lomb ULTRA®</strong> con tecnología MoistureSeal.</p>
            <p>Para comprar lentes de contacto graduados necesitas una prescripción vigente (no mayor a 1 año). Puedes subir tu receta directamente en nuestra web o enviárnosla por WhatsApp al (809) 694-2268. Nuestro equipo de soporte verifica que los parámetros sean correctos antes de procesar tu pedido.</p>
            <p>Los precios dependen de la marca, el tipo de lente y la graduación. El envío cuesta RD$250 en Santo Domingo y Gran Santo Domingo, y RD$350 en el interior; es gratis en compras desde RD$8,000. Los plazos de entrega también varían según el tipo de lente y el destino. Trabajamos a través de canales de distribución autorizados.</p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 py-8 border-t border-gray-100">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Explora por tipo de lente</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {SEO_LINKS.map(l => (
              <Link key={l.href} href={l.href} className="text-primary-600 hover:text-primary-700 text-sm font-medium py-2 px-3 rounded-xl hover:bg-teal-50 transition-all">
                → {l.label}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
