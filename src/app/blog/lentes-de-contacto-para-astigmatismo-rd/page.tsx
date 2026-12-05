export const revalidate = 300

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { getPreciosActuales, formatPrecio } from '@/lib/precios-blog'
import { CONTACTGO_INFO } from '@/lib/contactgo-policy'

// canonical
export const metadata = {
  openGraph: {
    images: [{ url: 'https://www.contactgo.net/og-image.jpg', width: 1200, height: 630 }],
    title: 'Lentes para Astigmatismo en RD',
    url: 'https://www.contactgo.net/blog/lentes-de-contacto-para-astigmatismo-rd',
    siteName: 'ContactGo',
    locale: 'es_DO',
    type: 'article',
  },
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-de-contacto-para-astigmatismo-rd' },
  title: 'Lentes de contacto para astigmatismo en RD — ContactGo',
  description: 'Todo lo que necesitas saber sobre lentes tóricos para astigmatismo en República Dominicana. Marcas, precios y cómo elegir el correcto.',
}

export default async function Page() {
  const precios = await getPreciosActuales([
    'acuvue-oasys-for-astigmatism-lentes-toricos-dominicana',
    'acuvue-moist-for-astigmatism-lentes-toricos-diarios-dominicana',
    'biofinity-toric-lentes-astigmatismo-coopervision-dominicana',
    'avaira-vitality-toric-lentes-astigmatismo-dominicana',
    'biofinity-lentes-contacto-mensuales-coopervision-dominicana',
  ])
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Lentes de contacto para astigmatismo en </span>
        </div>

        <div className="mb-2"><Link href="/blog" className="text-sm text-primary-600 font-semibold">← Blog</Link></div>
        <span className="text-xs font-semibold text-primary-600 bg-teal-50 px-2 py-0.5 rounded-full">Astigmatismo</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Lentes de contacto para astigmatismo en República Dominicana</h1>
                <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">CG</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Equipo ContactGo</p>
            <p className="text-xs text-gray-500">Especialistas en salud visual · Revisado por optómetra certificado</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span>📅 10 de mayo, 2026</span>
          <span>·</span>
          <Link href="/autor/equipo-contactgo" className="hover:text-primary-600 transition-colors">✍️ Equipo ContactGo</Link>
          <span>·</span>
          <span>⏱ 5 min lectura</span>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 list-decimal list-inside">
            <li key="0"><a href="#que-son" className="text-primary-600 hover:underline text-sm">Qué son los lentes tóricos</a></li>
            <li key="1"><a href="#diferencias" className="text-primary-600 hover:underline text-sm">Diferencias con los esféricos</a></li>
            <li key="2"><a href="#marcas" className="text-primary-600 hover:underline text-sm">Marcas disponibles en RD</a></li>
            <li key="3"><a href="#precios" className="text-primary-600 hover:underline text-sm">Precios actualizados</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline text-sm">Preguntas frecuentes</a></li>
          </ol>
        </div>


        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>El astigmatismo es una de las condiciones visuales más comunes en República Dominicana, afectando aproximadamente al 30% de la población. La buena noticia es que los lentes de contacto tóricos lo corrigen perfectamente, y hoy están disponibles en múltiples marcas y parámetros para encontrar el ajuste exacto que necesitas.</p>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
            <h2 className="font-bold text-gray-900 text-lg mb-2">¿Qué es el astigmatismo?</h2>
            <p className="text-sm">El astigmatismo ocurre cuando la córnea tiene forma ovalada en lugar de esférica, causando visión borrosa tanto de cerca como de lejos. En tu receta lo verás como los valores <strong>CYL (cilindro)</strong> y <strong>AXIS (eje)</strong>. Si tienes estos valores, necesitas lentes tóricos.</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Las mejores marcas de lentes tóricos disponibles en RD</h2>
            {[
              { marca: 'ACUVUE® OASYS® for Astigmatism', tipo: 'Quincenal', material: 'Senofilcon A (Silicona Hidrogel)', ventaja: 'Tecnología BLINK STABILIZED® — se estabiliza en 2-3 parpadeos. Opción quincenal con tecnología de estabilización.', href: '/producto/acuvue-oasys-for-astigmatism-lentes-toricos-dominicana', precio: formatPrecio(precios['acuvue-oasys-for-astigmatism-lentes-toricos-dominicana']) },
              { marca: '1-DAY ACUVUE® MOIST® for Astigmatism', tipo: 'Diario', material: 'Etafilcon A', ventaja: 'Ideal si prefieres lentes desechables diarios. Sin mantenimiento, máxima higiene.', href: '/producto/acuvue-moist-for-astigmatism-lentes-toricos-diarios-dominicana', precio: formatPrecio(precios['acuvue-moist-for-astigmatism-lentes-toricos-diarios-dominicana']) },
              { marca: 'Biofinity® Toric', tipo: 'Mensual', material: 'Comfilcon A (Silicona Hidrogel)', ventaja: 'Tecnología Aquaform — alta hidratación natural. Alternativa mensual de silicona hidrogel.', href: '/producto/biofinity-toric-lentes-astigmatismo-coopervision-dominicana', precio: formatPrecio(precios['biofinity-toric-lentes-astigmatismo-coopervision-dominicana']) },
              { marca: 'Avaira Vitality® Toric', tipo: 'Mensual', material: 'Fanfilcon A', ventaja: 'Buena alternativa económica con alto contenido de agua (48%).', href: '/producto/avaira-vitality-toric-lentes-astigmatismo-dominicana', precio: formatPrecio(precios['avaira-vitality-toric-lentes-astigmatismo-dominicana']) },
            ].map(m => (
              <div key={m.marca} className="bg-white border border-gray-100 rounded-2xl p-5 mb-3">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-bold text-gray-900">{m.marca}</h3>
                  <span className="text-xs bg-teal-50 text-primary-700 font-bold px-2 py-1 rounded-lg shrink-0">{m.precio}</span>
                </div>
                <p className="text-xs text-gray-500 mb-1">Reemplazo: {m.tipo} · {m.material}</p>
                <p className="text-sm text-gray-700 mb-3">{m.ventaja}</p>
                <Link href={m.href} className="text-sm text-primary-600 font-semibold hover:text-primary-700">Ver producto →</Link>
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-3">¿Cuánto tiempo tardan en llegar los lentes tóricos?</h2>
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
              <p className="text-sm text-amber-800">⏱️ <strong>Importante:</strong> Los lentes tóricos se fabrican a medida según tu graduación específica (Esfera, Cilindro y Eje). Por eso La entrega es de <strong>{CONTACTGO_INFO.delivery.toric}</strong>. Los lentes esféricos tienen entrega de 24 a 72 horas en todo el país. Vale la pena la espera — obtendrás el lente exacto para tu graduación.</p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-3">Lo que necesitas de tu receta</h2>
            <div className="bg-gray-50 rounded-2xl p-5 font-mono text-sm space-y-1">
              <p><strong>OD (ojo derecho) / OS (ojo izquierdo)</strong></p>
              <p>SPH: -2.50 ← graduación esférica</p>
              <p>CYL: -1.25 ← cilindro (astigmatismo)</p>
              <p>AXIS: 180 ← eje (dirección del astigmatismo)</p>
            </div>
            <p className="text-sm mt-3">Si tu CYL es mayor a -2.75, es posible que necesites los <Link href="/producto/biofinity-xr-toric-lentes-alta-graduacion-dominicana" className="text-primary-600 font-semibold">Biofinity XR Toric</Link> para astigmatismo de alta graduación.</p>
          </div>

          <div className="bg-teal-500 rounded-2xl p-6 text-white text-center">
            <h3 className="font-bold text-xl mb-2">¿Tienes astigmatismo? Encuentra tu lente exacto</h3>
            <p className="text-white/80 text-sm mb-4">Ingresa tu receta y te mostramos el lente tórico correcto para ti.</p>
            <Link href="/receta" className="bg-white text-primary-700 font-bold px-6 py-3 rounded-2xl inline-block hover:bg-gray-50 transition-all">
              Buscar con mi receta →
            </Link>
          </div>
        </div>
      
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Article", "MedicalWebPage"],
        "headline": "Lentes de contacto para astigmatismo en RD",
        "author": {"@type": "Organization", "name": "Equipo Editorial ContactGo", "url": "https://www.contactgo.net/autor/equipo-contactgo"},
        "publisher": {"@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": {"@type": "ImageObject", "url": "https://www.contactgo.net/logo.png"}},
        "datePublished": "2026-05-10",
        "dateModified": "2026-05-17", "lastReviewed": "2026-05-19",
      "reviewedBy": {
        "@type": "Organization",
        "name": "Comité de Optometría de ContactGo",
        "url": "https://www.contactgo.net/autor/equipo-contactgo"
      },
      "specialty": "Optometry",
      "medicalAudience": {"@type": "MedicalAudience", "audienceType": "Patient"},
        "inLanguage": "es-DO",
        "url": "https://www.contactgo.net/blog/lentes-de-contacto-para-astigmatismo-rd"
      })}} />
      
          {/* Autor médico verificado */}
        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <div className="flex items-start gap-3">
            <div className="shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="text-sm">
              <p className="font-bold text-gray-900 mb-0.5">Información médica revisada</p>
              <p className="text-gray-600 leading-relaxed">
                Escrito por <strong>Equipo ContactGo</strong>, Especialistas en Salud Visual · · <span className="text-gray-400"> Última revisión: mayo 2026</span>
              </p>
            </div>
          </div>
        </div>
        {/* Disclaimer médico */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-8 text-sm text-amber-900">
            <strong>⚠️ Aviso médico:</strong> Este artículo es informativo y no sustituye la consulta con un profesional óptico u oftalmólogo. Los lentes de contacto son productos sanitarios que requieren prescripción. Si experimentas molestias, suspende su uso y consulta a tu especialista.
          </div>
      
        <div className="mt-10 bg-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <p className="text-sm text-gray-600 mb-3">ACUVUE Oasys, Biofinity Toric y más</p>
          <Link href="/toricos" className="inline-flex items-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">
            Ver lentes tóricos →
          </Link>
        </div>

        <section id="faq">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
          <div className="space-y-3">
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué lentes de contacto necesito para el astigmatismo?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Necesitas lentes tóricos. Son diferentes a los lentes esféricos porque tienen un diseño especial que se mantiene orientado correctamente en el ojo para corregir la curvatura irregular de la córnea. Los encontrarás en tu receta con valores de CYL y AXIS.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Los lentes tóricos son más caros que los normales?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí, generalmente entre un 20-30% más que los equivalentes esféricos. En ContactGo, Biofinity Toric cuesta {formatPrecio(precios['biofinity-toric-lentes-astigmatismo-coopervision-dominicana'])} y Biofinity esférico {formatPrecio(precios['biofinity-lentes-contacto-mensuales-coopervision-dominicana'])}. Los precios pueden variar según la presentación.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Se ven borrosos los lentes tóricos?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">No deben verse borrosos. Si ves borroso con lentes tóricos puede deberse a una graduación incorrecta, lentes rotados, o un diseño de estabilización inadecuado para tu ojo. Consulta con tu optometrista.</p>
          </details>
          </div>
        </section>

        <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe tus lentes con plazos según su categoría</h3>
          <p className="text-sm text-gray-500 mb-4">directo del fabricante · Directo del fabricante · Pago seguro con AZUL</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo completo →</Link>
            <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta gratis</Link>
            <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
