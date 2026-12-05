import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import ProductCard from '@/components/shop/ProductCard'
import { CONTACTGO_INFO, getDeliveryPolicyText } from '@/lib/contactgo-policy'

export const metadata: Metadata = {
  title: 'Lentes de Contacto en Punta Cana RD | Envío a Domicilio — ContactGo',
  description: `Compra lentes de contacto con entrega en Punta Cana. ACUVUE, Biofinity y Air Optix de canales de distribución autorizados. Envío RD${CONTACTGO_INFO.shipping.interior}. ${CONTACTGO_INFO.delivery.spherical}`,
  alternates: { canonical: 'https://www.contactgo.net/lentes-de-contacto/punta-cana' },
  openGraph: {
    title: 'Lentes de Contacto en Punta Cana | ContactGo',
    description: `Tiempos de entrega por categoría: ${getDeliveryPolicyText()} ${CONTACTGO_INFO.brand.distribution}`,
    url: 'https://www.contactgo.net/lentes-de-contacto/punta-cana',
    locale: 'es_DO', siteName: 'ContactGo', type: 'website',
  },
}

export const revalidate = 60

const faqs = [
              { q: '¿Cuánto tarda el envío a Punta Cana?', a: getDeliveryPolicyText() },
              { q: '¿Cuánto cuesta el envío a Punta Cana?', a: `El envío a Punta Cana tiene un costo de RD${CONTACTGO_INFO.shipping.interior}. El envío es gratis en compras desde RD${CONTACTGO_INFO.shipping.freeFrom.toLocaleString('es-DO')}.` },
              { q: '¿Hacen entregas en Bávaro y Cap Cana?', a: 'Sí. Cubrimos todo el corredor turístico: Punta Cana, Bávaro, Cap Cana, El Cortecito, Uvero Alto y zonas aledañas.' },
              { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos tarjeta de crédito/débito Visa y Mastercard procesado por AZUL — Banco Popular. Pago 100% seguro con tecnología 3D Secure.' },
]

export default async function Page() {
  const sb = await createServerSupabaseClient()
  const { data: products } = await sb.from('products').select('id, nombre, slug, precio, imagen_url, tipo, stock, marca, reemplazo, contenido, sph_disponibles, colores_disponibles, activo, archivado')
    .eq('activo', true).gt('stock', 0)
    .in('tipo', ['esferico','torico','multifocal','color'])
    .order('nombre').limit(8)

  return (
    <>
      <Navbar />
      <main id="main-content" className="pb-20">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-4 flex items-center gap-1.5 text-xs text-gray-400">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/lentes-de-contacto" className="hover:text-primary-600">Lentes de Contacto</Link><span>/</span>
          <span className="text-gray-700 font-medium">Punta Cana</span>
        </nav>

        <section className="bg-gradient-to-br from-amber-600 via-teal-500 to-teal-600 text-white py-14 px-4 text-center mt-2">
          <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Envío RD${CONTACTGO_INFO.shipping.interior} · entrega según producto</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Lentes de Contacto en Punta Cana</h1>
          <p className="text-white/90 text-lg max-w-xl mx-auto">Entrega a domicilio en Punta Cana y toda la región. ACUVUE, Biofinity y Air Optix a través de canales de distribución autorizados.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <Link href="/receta" className="bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors">Usar mi receta</Link>
            <Link href="/catalogo" className="border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">Ver catálogo completo</Link>
          </div>
        </section>

        {(products ?? []).length > 0 && (
          <section className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Productos disponibles con envío a Punta Cana</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {(products ?? []).map(p => <ProductCard key={p.id} product={p as any} />)}
            </div>
            <div className="text-center mt-6">
              <Link href="/catalogo" className="btn-primary px-8 py-3">Ver todos los productos</Link>
            </div>
          </section>
        )}

        <section className="max-w-3xl mx-auto px-4 py-10 space-y-4 text-gray-600 leading-relaxed border-t border-gray-100">
          <h2 className="font-display text-2xl font-bold text-gray-900">Lentes de contacto con envío a Punta Cana</h2>
          <p>ContactGo es una tienda en línea 100% especializada en lentes de contacto, con envío a domicilio en <strong>Punta Cana</strong> y toda su región. No necesitas ir a una óptica — los plazos de entrega dependen de la categoría, el destino y la disponibilidad del producto.</p>
          <p>Trabajamos con marcas reconocidas y canales de distribución autorizados; los productos se entregan sellados y en su empaque original. El envío a Punta Cana tiene un costo de <strong>RD${CONTACTGO_INFO.shipping.interior}</strong>, gratis en compras desde RD${CONTACTGO_INFO.shipping.freeFrom.toLocaleString('es-DO')}.</p>
          <p>¿Tienes tu receta óptica? Usa nuestra <Link href="/receta" className="text-primary-600 font-semibold">calculadora de receta inteligente</Link> y encontramos el lente exacto en minutos.</p>

          <h3 className="font-bold text-gray-900 text-lg mt-6">Marcas más pedidas en Punta Cana</h3>
          <p>En la zona turística, en lentes de color puedes consultar opciones como: <strong>AIR OPTIX® COLORS</strong> y <strong>FreshLook® Colorblends</strong>. Para lentes correctivos, <strong>ACUVUE® MOIST®</strong> diarios son una opción diaria disponible en el catálogo.</p>
          
          <h3 className="font-bold text-gray-900 text-lg mt-6">Cobertura en la región Este</h3>
          <p>Hacemos entregas en toda la región: <strong>Bávaro, Punta Cana, Cap Cana, El Cortecito, Cabeza de Toro, Uvero Alto, Higüey, La Romana, San Pedro de Macorís</strong> y zonas hoteleras. </p>
          
          <h3 className="font-bold text-gray-900 text-lg mt-6">¿Cómo recibir tus lentes en Punta Cana?</h3>
          <p>Entregamos directamente en tu domicilio, hotel o apartamento en Punta Cana. Nuestros mensajeros conocen todas las áreas turísticas incluyendo complejos hoteleros en Bávaro y Cap Cana. También puedes coordinar por WhatsApp para instrucciones específicas de entrega.</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[['🚚',`Envío RD${CONTACTGO_INFO.shipping.interior}`],['📦','Entrega según producto'],['✅','Canales autorizados'],['↩️','Devolución 7 días']].map(([i,t]) => (
              <div key={String(t)} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                <span className="text-xl block mb-1">{i}</span>
                <span className="text-xs font-semibold text-gray-600">{t}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 py-10 border-t border-gray-100">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Preguntas frecuentes — Punta Cana</h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q} className="bg-gray-50 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{f.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        })}} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "ContactGo — Lentes de Contacto Punta Cana",
        "url": "https://www.contactgo.net/lentes-de-contacto/punta-cana",
        "telephone": "+1-809-694-2268",
        "email": "info@contactgo.net",
        "areaServed": {
          "@type": "City",
          "name": "Punta Cana",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "La Altagracia",
            "addressCountry": "DO"
          }
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Lentes de contacto en Punta Cana",
          "url": "https://www.contactgo.net/catalogo"
        }
      })}} />
      </main>
      <Footer />
    </>
  )
}
