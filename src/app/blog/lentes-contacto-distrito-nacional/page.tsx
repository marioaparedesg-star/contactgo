export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import type { Metadata } from 'next'
import PrecioVivo from '@/components/ui/PrecioVivo'

export const metadata: Metadata = {
  title: 'Lentes de contacto en Distrito Nacional — Entrega a domicilio 2026 — ContactGo',
  description: 'Compra lentes de contacto con entrega en Distrito Nacional y Santo Domingo. ACUVUE, Biofinity, Air Optix certificados. Entrega 24 a 72 horas para lentes esféricos. Sin salir de casa. Pago con AZUL.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-contacto-distrito-nacional' },
  openGraph: {
    type: 'article', title: 'Lentes de contacto en Distrito Nacional — Entrega a tu puerta 2026',
    description: 'Compra lentes de contacto con entrega en Distrito Nacional, Distrito Nacional. ACUVUE, Biofinity, Air Optix certificados. Entrega 24 a 72 horas para lentes esféricos. Sin salir de casa. Pago con AZUL.',
    url: 'https://www.contactgo.net/blog/lentes-contacto-distrito-nacional',
    siteName: 'ContactGo', locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/lentes-contacto-entrega-rd.webp', width: 1200, height: 630, alt: 'Lentes de contacto en Distrito Nacional — Entrega a tu puerta 2026' }],
  },
}

export default function Page() {
  const MARCAS = [
    { nombre: 'ACUVUE® Oasys', precio: 'RD$3,500', slug: 'acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana', tipo: 'Quincenal' },
    { nombre: 'Air Optix® HydraGlyde', precio: 'RD$3,818', slug: 'air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana', tipo: 'Mensual' },
    { nombre: 'Biofinity®', precio: 'RD$3,650', slug: 'biofinity-lentes-contacto-mensuales-coopervision-dominicana', tipo: 'Mensual' },
    { nombre: '1-DAY ACUVUE® MOIST®', precio: 'RD$3,500', slug: '1-day-acuvue-moist-lentes-contacto-diarios-dominicana', tipo: 'Diario' },
    { nombre: 'Air Optix® COLORS', precio: 'RD$1,990', slug: 'air-optix-colors-lentes-contacto-color-dominicana', tipo: 'Color mensual' },
    { nombre: 'Bausch+Lomb ULTRA®', precio: 'RD$3,750', slug: 'bausch-lomb-ultra-lentes-contacto-mensuales-dominicana', tipo: 'Mensual' },
  ]

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Article",
            "headline": "Lentes de contacto en Distrito Nacional — Entrega a tu puerta 2026",
            "description": "Compra lentes de contacto con entrega en Distrito Nacional, Distrito Nacional. ACUVUE, Biofinity, Air Optix certificados. Entrega 24 a 72 horas para lentes esféricos. Sin salir de casa. Pago con AZUL.",
            "author": { "@type": "Organization", "name": "Equipo ContactGo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-20", "dateModified": "2026-06-20",
            "url": "https://www.contactgo.net/blog/lentes-contacto-distrito-nacional", "inLanguage": "es-DO",
            "about": { "@type": "Place", "name": "Distrito Nacional", "addressCountry": "DO" } },
          { "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [
              { "@type": "Question", "name": "¿Hacen entrega de lentes de contacto en Distrito Nacional?", "acceptedAnswer": { "@type": "Answer", "text": "Sí. ContactGo entrega lentes de contacto en Ciudad de Santo Domingo y el Distrito Nacional según el tipo de lente y su disponibilidad para lentes esféricos. El proceso es 100% online y el pago con tarjeta a través de AZUL/Banco Popular." } },
 { "@type": "Question", "name": "¿Cuánto cuesta el envío a Distrito Nacional?", "acceptedAnswer": { "@type": "Answer", "text": "El costo de envío a Distrito Nacional se calcula al momento del checkout. Los pedidos superiores a tienen envío gratuito. Consulta el costo exacto al agregar tu dirección de entrega." } },
              { "@type": "Question", "name": "¿Cuánto tarda la entrega en Distrito Nacional?", "acceptedAnswer": { "@type": "Answer", "text": "La entrega en Distrito Nacional es según el tipo de lente y su disponibilidad para lentes esféricos en Santo Domingo." } },
              { "@type": "Question", "name": "¿Qué marcas de lentes puedo comprar con entrega en Distrito Nacional?", "acceptedAnswer": { "@type": "Answer", "text": "En ContactGo tienes acceso a más de 30 productos de ACUVUE, Air Optix, Biofinity, Bausch+Lomb, CooperVision y más, todos certificados y directo del fabricante." } }
            ] },
          { "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "Lentes en Distrito Nacional", "item": "https://www.contactgo.net/blog/lentes-contacto-distrito-nacional" }
            ] }
        ]) }} />

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Lentes en Distrito Nacional</span>
        </div>

        <span className="text-xs font-semibold text-primary-600 bg-[#E6FBFB] px-2 py-0.5 rounded-full"> Entrega en Distrito Nacional</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Lentes de contacto en Distrito Nacional — Entrega a tu puerta 2026</h1>

        <div className="flex items-center gap-3 mb-5 p-4 bg-[#EEF2F8] border border-green-100 rounded-2xl">
          <span className="text-2xl"></span>
          <div>
            <p className="text-sm font-bold text-[#002455]">Entrega 24 a 72 horas para lentes esféricos en Distrito Nacional y Ciudad de Santo Domingo y el Distrito Nacional</p>
            <p className="text-xs text-[#002455]">directo del fabricante · Pago seguro con AZUL/Banco Popular</p>
          </div>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>Comprar lentes de contacto en Distrito Nacional nunca fue tan fácil. ContactGo entrega directamente en Ciudad de Santo Domingo y el Distrito Nacional según el tipo de lente y su disponibilidad para lentes esféricos — sin necesidad de visitar ninguna tienda. Más de 30 productos de las marcas más reconocidas del mundo, directo del fabricante.</p>

          <section>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Productos más vendidos disponibles en Distrito Nacional</h2>
            <div className="space-y-2">
              {MARCAS.map(m => (
                <a key={m.slug} href={`/producto/${m.slug}`} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all group">
                  <div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">{m.nombre}</p><p className="text-xs text-gray-500">{m.tipo}</p></div>
                  <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900 text-sm"><PrecioVivo slug={m.slug} /></p><p className="text-[11px] text-primary-600">Ver →</p></div>
                </a>
              ))}
            </div>
            <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo (30+ productos) →</Link>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">¿Cómo recibir lentes en Distrito Nacional?</h2>
            <div className="space-y-3">
              {[
                { paso: '1', titulo: 'Elige tu lente en línea', desc: 'Busca por marca, tipo o graduación. Más de 30 productos disponibles.' },
                { paso: '2', titulo: 'Ingresa tu dirección en Distrito Nacional', desc: 'Al hacer checkout, ingresa tu dirección exacta en Ciudad de Santo Domingo y el Distrito Nacional.' },
                { paso: '3', titulo: 'Paga con AZUL de forma segura', desc: 'Tarjeta VISA o Mastercard. Procesado por AZUL/Banco Popular.' },
                { paso: '4', titulo: 'Recibe en 24 a 72 horas para lentes esféricos', desc: 'El mensajero te contacta para coordinar. Sin necesidad de estar en un lugar fijo.' },
              ].map(s => (
                <div key={s.paso} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-7 h-7 bg-[#01B2B7] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">{s.paso}</div>
                  <div><p className="font-bold text-gray-900 text-sm">{s.titulo}</p><p className="text-xs text-gray-600">{s.desc}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className="my-8 rounded-2xl border border-[#CCF7F8] bg-[#E6FBFB] p-5">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-2">Envío en esta zona</h2>
            <p className="text-gray-700 text-sm leading-relaxed">Costo de envío en Distrito Nacional y Santo Domingo: <strong>RD$250</strong>. Al resto del país: <strong>RD$350</strong>.</p>
            <ul className="mt-3 text-sm text-gray-700 space-y-1 list-disc pl-5">
              <li>Lentes esféricos: <strong>24 a 72 horas</strong>.</li>
              <li>Lentes de color: <strong>24 a 48 horas</strong>.</li>
              <li>Lentes multifocales: <strong>1 a 5 días</strong>.</li>
              <li>Lentes tóricos (bajo pedido): <strong>25 a 45 días</strong>.</li>
            </ul>
            <p className="mt-3 text-sm text-gray-700">Guías relacionadas: <Link href="/blog/comprar-lentes-contacto-online-republica-dominicana" className="text-[#016A6D] underline">cómo comprar online</Link>, <Link href="/blog/como-leer-receta-optica-rd" className="text-[#016A6D] underline">cómo leer tu receta</Link> y <Link href="/blog/acuvue-oasys-precio-republica-dominicana" className="text-[#016A6D] underline">precio de ACUVUE OASYS</Link>.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Preguntas frecuentes — Entrega en Distrito Nacional</h2>
            <div className="space-y-3">
              {[
                { q: '¿Hacen entrega en Distrito Nacional?', a: 'Sí. ContactGo entrega lentes de contacto en Ciudad de Santo Domingo y el Distrito Nacional según el tipo de lente y su disponibilidad para lentes esféricos.' },
                { q: '¿Necesito receta para pedir?', a: 'Para lentes graduados sí necesitas tu prescripción. Para lentes de color sin graduación no es necesaria.' },
                { q: '¿Cuánto tarda la entrega en Distrito Nacional?', a: 'Los lentes esféricos se entregan en 24 a 72 horas en todo el país. Los demás productos mantienen sus plazos según su categoría y disponibilidad.' },
                { q: '¿Cómo pago?', a: 'Con tarjeta de crédito o débito VISA/Mastercard a través de AZUL/Banco Popular. Pago seguro.' },
              ].map((item, i) => (
                <details key={i} className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">{item.q}<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
                  <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="grid gap-2">
            <h3 className="font-bold text-gray-900">También puede interesarte</h3>
            <a href="/blog/comprar-lentes-contacto-online-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo comprar lentes online en RD con seguridad</p><p className="text-xs text-gray-500 mt-0.5">Guía completa de compra segura</p></a>
            <a href="/blog/acuvue-oasys-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all"><p className="text-sm font-semibold text-primary-600">→ ACUVUE Oasys precio en RD</p><p className="text-xs text-gray-500 mt-0.5">Los más vendidos con precio actualizado</p></a>
            <a href="/blog/como-leer-receta-optica-rd" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo leer tu receta óptica</p><p className="text-xs text-gray-500 mt-0.5">Qué significa cada valor</p></a>
          </div>
        </div>

        <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-1">Recibe en Distrito Nacional en 24 a 72 horas para lentes esféricos</h3>
          <p className="text-sm text-gray-500 mb-4">directo del fabricante · Directo del fabricante · Pago seguro con AZUL · Sin salir de casa</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-[#01B2B7] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#018E92] transition-colors text-sm">Ver catálogo completo →</a>
            <a href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-[#E6FBFB] transition-colors text-sm">Calcular mi receta</a>
            <a href="https://wa.me/18096942268?text=Hola%2C%20quiero%20lentes%20con%20entrega%20en%20Distrito%20Nacional" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Pedir por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
