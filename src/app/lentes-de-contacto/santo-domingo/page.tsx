import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import ProductCard from '@/components/shop/ProductCard'
import { CONTACTGO_INFO, getDeliveryPolicyText } from '@/lib/contactgo-policy'

export const metadata: Metadata = {
  title: 'Lentes de Contacto en Santo Domingo RD — ContactGo',
  description: `Compra lentes de contacto con entrega a domicilio en Santo Domingo. ACUVUE, Biofinity y Air Optix. Envío RD${CONTACTGO_INFO.shipping.santoDomingo}. ${CONTACTGO_INFO.delivery.spherical}`,
  alternates: { canonical: 'https://www.contactgo.net/lentes-de-contacto/santo-domingo' },
  openGraph: {
    title: 'Lentes de Contacto en Santo Domingo | ContactGo',
    description: getDeliveryPolicyText(),
    url: 'https://www.contactgo.net/lentes-de-contacto/santo-domingo',
    locale: 'es_DO', siteName: 'ContactGo', type: 'website',
  },
}

export const revalidate = 60

const faqs = [
  { q: '¿Cuánto tarda el envío en Santo Domingo?', a: getDeliveryPolicyText() },
  { q: '¿Cuánto cuesta el envío a Santo Domingo?', a: `El envío a Santo Domingo tiene un costo fijo de RD${CONTACTGO_INFO.shipping.santoDomingo}. Es gratis en compras desde RD${CONTACTGO_INFO.shipping.freeFrom.toLocaleString('es-DO')}.` },
  { q: '¿Hacen entregas en todos los sectores de Santo Domingo?', a: 'Sí, cubrimos todos los sectores: Piantini, Naco, Evaristo Morales, Los Prados, Bella Vista, Gazcue, Los Cacicazgos, La Esperilla, El Millón, Los Alcarrizos, Herrera, Villa Mella y más.' },
  { q: '¿Qué métodos de pago aceptan en Santo Domingo?', a: 'Aceptamos tarjeta de crédito/débito Visa y Mastercard procesado por AZUL — Banco Popular. Pago 100% seguro con tecnología 3D Secure.' },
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
          <span className="text-gray-700 font-medium">Santo Domingo</span>
        </nav>

        <section className="bg-gradient-to-br from-teal-600 via-teal-500 to-teal-600 text-white py-14 px-4 text-center mt-2">
          <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Envío RD$250 · entrega según producto</span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Lentes de Contacto en Santo Domingo</h1>
          <p className="text-primary-100 text-lg max-w-xl mx-auto">Entrega a domicilio en toda el área metropolitana. ACUVUE, Biofinity, Air Optix y más, de canales de distribución autorizados.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <Link href="/receta" className="bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors">Usar mi receta</Link>
            <Link href="/catalogo" className="border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">Ver catálogo completo</Link>
          </div>
        </section>

        {/* Productos populares */}
        {(products ?? []).length > 0 && (
          <section className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Productos más pedidos en Santo Domingo</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {(products ?? []).map(p => <ProductCard key={p.id} product={p as any} />)}
            </div>
            <div className="text-center mt-6">
              <Link href="/catalogo" className="btn-primary px-8 py-3">Ver todos los productos</Link>
            </div>
          </section>
        )}

        {/* Contenido SEO */}
        <section className="max-w-3xl mx-auto px-4 py-10 space-y-4 text-gray-600 leading-relaxed border-t border-gray-100">
          <h2 className="font-display text-2xl font-bold text-gray-900">Compra lentes de contacto en Santo Domingo sin salir de casa</h2>
          <p>ContactGo es una tienda en línea 100% especializada en lentes de contacto, con entrega a domicilio en toda el área metropolitana de <strong>Santo Domingo</strong>. Los plazos de entrega dependen de la categoría, el destino y la disponibilidad del producto.</p>
          <p>Trabajamos con marcas reconocidas y canales de distribución autorizados; los productos se entregan sellados y en su empaque original. El envío a Santo Domingo tiene un costo fijo de <strong>RD${CONTACTGO_INFO.shipping.santoDomingo}</strong> y es gratis en compras desde RD${CONTACTGO_INFO.shipping.freeFrom.toLocaleString('es-DO')}.</p>
          <p>¿Tienes tu receta óptica? Usa nuestra <Link href="/receta" className="text-primary-600 font-semibold">calculadora de receta inteligente</Link> y encontramos el lente exacto según tu SPH, CYL y AXIS en minutos.</p>

          {/* Trust strip */}

          <h3 className="font-bold text-gray-900 text-lg mt-6">Marcas más pedidas en Santo Domingo</h3>
          <p>En el catálogo puedes encontrar <strong>ACUVUE® OASYS®</strong> para uso diario y laboral, y <strong>AIR OPTIX® Colors</strong> para ocasiones especiales. También puedes consultar las opciones mensuales de <strong>Biofinity®</strong> según la disponibilidad del catálogo.</p>

          <h3 className="font-bold text-gray-900 text-lg mt-6">Sectores con cobertura de entrega</h3>
          <p>Cubrimos toda la Gran Santo Domingo: <strong>Piantini, Naco, Mirador Sur, Bella Vista, Gazcue, Zona Colonial, Los Cacicazgos, Arroyo Hondo, La Esperilla, Serralles, Los Prados, Evaristo Morales</strong> y también sectores populares como <strong>Los Mina, Villa Mella, Herrera, Cristo Rey, Villas Agrícolas, Alma Rosa y Km 13</strong>. También entregamos en el Distrito Nacional y la provincia Santo Domingo Este, Oeste y Norte.</p>

          <h3 className="font-bold text-gray-900 text-lg mt-6">¿Cómo enviar tu receta desde Santo Domingo?</h3>
          <p>Tienes tres opciones: (1) Usa nuestra <a href="/receta" className="text-primary-600 font-semibold">calculadora de receta</a> con los valores de tu prescripción. (2) Envíanos foto de tu receta por WhatsApp al {CONTACTGO_INFO.contact.whatsappDisplay}.</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[['🚚',`Envío RD${CONTACTGO_INFO.shipping.santoDomingo}`],['📦','Entrega según producto'],['✅','Canales autorizados'],['↩️','Devolución 7 días']].map(([i,t]) => (
              <div key={String(t)} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                <span className="text-xl block mb-1">{i}</span>
                <span className="text-xs font-semibold text-gray-600">{t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-4 py-10 border-t border-gray-100">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Preguntas frecuentes — Santo Domingo</h2>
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
        "name": "ContactGo — Lentes de Contacto Santo Domingo",
        "url": "https://www.contactgo.net/lentes-de-contacto/santo-domingo",
        "telephone": CONTACTGO_INFO.contact.telephone,
        "email": CONTACTGO_INFO.contact.email,
        "areaServed": {
          "@type": "City",
          "name": "Santo Domingo",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Distrito Nacional",
            "addressCountry": "DO"
          }
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Lentes de contacto en Santo Domingo",
          "url": "https://www.contactgo.net/catalogo"
        }
      })}} />
      </main>
      <Footer />
    </>
  )
}
