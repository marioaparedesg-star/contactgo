import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import ProductCard from '@/components/shop/ProductCard'

export const metadata: Metadata = {
  title: 'Soluciones y Gotas para Lentes de Contacto RD — ContactGo',
  description: 'Soluciones multipropósito para lentes de contacto en República Dominicana: Opti-Free Puremoist, Dream Eye, Prolub Hyfresh y Sprainer. Entrega de 24 a 48 horas.',
  alternates: { canonical: 'https://www.contactgo.net/soluciones' },
  openGraph: {
    title: 'Soluciones y Gotas para Lentes RD',
    description: 'Soluciones multipropósito disponibles en catálogo para lentes de contacto en República Dominicana.',
    url: 'https://www.contactgo.net/soluciones',
    locale: 'es_DO',
    siteName: 'ContactGo',
    type: 'website',
  },
}
export const revalidate = 60

export default async function Page() {
  const sb = await createServerSupabaseClient()
  const { data: soluciones } = await sb.from('products').select('*').eq('activo', true).eq('tipo', 'solucion').order('nombre')
  const { data: gotas } = await sb.from('products').select('*').eq('activo', true).eq('tipo', 'gota').order('nombre')
  // Mantenemos listas separadas para mostrarlas en secciones distintas
  const productosCuidado = [...(soluciones ?? []), ...(gotas ?? [])]

  return (
    <>
      <Navbar />
      <main id="main-content" className="pb-20">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-4 flex items-center gap-1.5 text-xs text-gray-400">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <span className="text-gray-700 font-medium">Soluciones y Gotas</span>
        </nav>
        <section className="bg-gradient-to-br from-teal-700 via-teal-500 to-blue-600 text-white py-14 px-4 text-center mt-2">
          <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Cuidado ocular</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Soluciones y Gotas para Lentes en RD</h1>
          <p className="text-teal-100 text-lg max-w-xl mx-auto">Opti-Free Puremoist, Dream Eye, Prolub Hyfresh y Sprainer: soluciones para limpiar, desinfectar y almacenar tus lentes de contacto.</p>
        </section>
        {/* ── Soluciones Multipropósito ─────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 pt-10 pb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
              <span className="text-lg">🧴</span>
            </div>
            <div>
              <h2 className="font-display font-bold text-gray-900 text-lg">Soluciones Multipropósito</h2>
              <p className="text-xs text-gray-500">Limpieza, desinfección y almacenamiento de lentes</p>
            </div>
            <span className="ml-auto text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-100">
              {(soluciones ?? []).length} productos
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {(soluciones ?? []).map(p => <ProductCard key={p.id} product={p as any} />)}
          </div>
        </section>

        {/* ── Gotas Lubricantes ─────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 pt-4 pb-10 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-5 mt-6">
            <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
              <span className="text-lg">💧</span>
            </div>
            <div>
              <h2 className="font-display font-bold text-gray-900 text-lg">Gotas Lubricantes</h2>
              <p className="text-xs text-gray-500">Para ojos secos y confort durante todo el día</p>
            </div>
            <span className="ml-auto text-xs font-bold bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full border border-teal-100">
              {(gotas ?? []).length} productos
            </span>
          </div>
          {(gotas ?? []).length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {(gotas ?? []).map(p => <ProductCard key={p.id} product={p as any} />)}
            </div>
          ) : (
            <p className="rounded-xl bg-gray-50 p-5 text-sm text-gray-600">Actualmente no hay gotas lubricantes activas en el catálogo. Consulta disponibilidad con nuestro equipo.</p>
          )}
        </section>
        <section className="max-w-3xl mx-auto px-4 py-10 space-y-4 text-gray-600 leading-relaxed border-t border-gray-100">
          <h2 className="font-display text-2xl font-bold text-gray-900">Soluciones y gotas para lentes en República Dominicana</h2>
          <p>Para mantener tus lentes de contacto en buenas condiciones, utiliza una solución compatible con el material de tus lentes y sigue las instrucciones del fabricante. En el catálogo activo están disponibles <strong>Opti-Free® Puremoist</strong>, <strong>Dream Eye</strong>, <strong>PROLUB® Hyfresh</strong> y <strong>Sprainer</strong>.</p>
          <p>Las gotas lubricantes están temporalmente sin productos activos publicados en el catálogo. Consulta disponibilidad antes de comprar y verifica que cualquier gota sea compatible con tus lentes de contacto.</p>
        </section>

        <section className="max-w-3xl mx-auto px-4 py-10 border-t border-gray-100">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {[
              { q: '¿Qué solución multipropósito es mejor?', a: 'Depende del material de tus lentes y de las indicaciones del fabricante. Revisa la etiqueta de compatibilidad y sigue el tiempo de desinfección indicado. Si tienes sensibilidad o dudas, consulta a tu profesional de salud visual.' },
              { q: '¿Puedo usar gotas para ojos secos con lentes de contacto?', a: 'Solo utiliza gotas cuya etiqueta indique expresamente que son compatibles con lentes de contacto. No todas las gotas tienen esa indicación; consulta el envase o a tu profesional de salud visual.' },
              { q: '¿Cuánto tiempo dura una solución multipropósito?', a: 'El periodo de uso después de abrirla depende de cada producto. Sigue las indicaciones del fabricante y no utilices la solución después de su fecha límite.' },
            ].map(f => (
              <div key={f.q} className="bg-gray-50 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{f.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Schema ItemList para rich results */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Lentes de contacto soluciones en República Dominicana",
          "description": "Lista de lentes de contacto soluciones disponibles en ContactGo RD",
          "url": "https://www.contactgo.net/soluciones",
          "itemListElement": productosCuidado.map((product, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "Product",
              "name": product.nombre,
              "url": `https://www.contactgo.net/producto/${product.slug || product.id}`,
              ...(product.imagen_url ? { "image": product.imagen_url } : {}),
              "offers": {
                "@type": "Offer",
                "priceCurrency": "DOP",
                "price": String(product.precio ?? 0),
                "availability": Number(product.stock ?? 0) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
              }
            }
          }))
        })}} />

        {/* FAQPage Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [{"@type": "Question", "name": "¿Cuál es la diferencia entre solución multipropósito y de peróxido?", "acceptedAnswer": {"@type": "Answer", "text": "La multipropósito limpia, aclara y desinfecta en un solo paso. La de peróxido (como AOSept) es más efectiva para limpiar depósitos pero requiere neutralización antes de usar los lentes."}}, {"@type": "Question", "name": "¿Con qué frecuencia debo cambiar la solución?", "acceptedAnswer": {"@type": "Answer", "text": "Debes cambiar la solución de tu estuche cada vez que guardes los lentes. Nunca reutilices la solución anterior ni mezcles marcas diferentes."}}, {"@type": "Question", "name": "¿Puedo usar solución salina para limpiar lentes de contacto?", "acceptedAnswer": {"@type": "Answer", "text": "No. La solución salina solo enjuaga, no desinfecta. Siempre usa una solución multipropósito o de peróxido certificada para lentes de contacto."}}]
        })}} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {"@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net"},
          {"@type": "ListItem", "position": 2, "name": "Soluciones para Lentes", "item": "https://www.contactgo.net/soluciones"}
        ]
      })}} />
      </main>
      <Footer />
    </>
  )
}
