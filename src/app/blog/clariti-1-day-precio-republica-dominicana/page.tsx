export const revalidate = 300
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { getShippingPolicyText, getDeliveryPolicyText } from '@/lib/contactgo-policy'
import { getPreciosActuales, formatPrecio } from '@/lib/precios-blog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'clariti 1 day precio en República Dominicana 2026 — ContactGo',
  description: 'Consulta los precios vigentes de clariti 1 day esférico, tórico y multifocal en el catálogo ContactGo.',
  alternates: { canonical: 'https://www.contactgo.net/blog/clariti-1-day-precio-republica-dominicana' },
  openGraph: {
    type: 'article', title: 'clariti® 1 day precio en República Dominicana 2026',
    description: 'Precio de clariti 1 day en RD: esférico RD$3,255 · tórico RD$4,250 · multifocal RD$4,450. CooperVision a través de canales de distribución autorizados. Diarios. Entrega según tipo de lente y destino.',
    url: 'https://www.contactgo.net/blog/clariti-1-day-precio-republica-dominicana',
    siteName: 'ContactGo', locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/clariti-1-day-precio-republica-dominicana.webp', width: 1200, height: 630, alt: 'clariti® 1 day precio en República Dominicana 2026' }],
  },
}

export default async function Page() {
  const precios = await getPreciosActuales([
    'clariti-1-day-lentes-contacto-diarios-dominicana',
    'clariti-1-day-toric-lentes-contacto-diarios-astigmatismo-dominicana',
    'clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana',
  ])
  const precioEsferico = precios['clariti-1-day-lentes-contacto-diarios-dominicana']
  const precioTorico = precios['clariti-1-day-toric-lentes-contacto-diarios-astigmatismo-dominicana']
  const precioMultifocal = precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana']
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Article",
            "headline": "clariti® 1 day precio en República Dominicana 2026",
            "description": `clariti 1 day esférico: ${formatPrecio(precioEsferico)}; tórico: ${formatPrecio(precioTorico)}; multifocal: ${formatPrecio(precioMultifocal)}. Precios vigentes del catálogo ContactGo.`,
            "author": { "@type": "Organization", "name": "Equipo ContactGo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-20", "dateModified": "2026-12-05",
            "url": "https://www.contactgo.net/blog/clariti-1-day-precio-republica-dominicana", "inLanguage": "es-DO" },
          { "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [{"@type": "Question", "name": "\u00bfCu\u00e1nto cuestan los clariti 1 day en Rep\u00fablica Dominicana?", "acceptedAnswer": {"@type": "Answer", "text": `En ContactGo: clariti 1 day esférico ${formatPrecio(precioEsferico)} (caja 30), toric ${formatPrecio(precioTorico)} (caja 30) y multifocal ${formatPrecio(precioMultifocal)} (caja 30). ${getDeliveryPolicyText()}`}}, {"@type": "Question", "name": "\u00bfQu\u00e9 son los clariti 1 day?", "acceptedAnswer": {"@type": "Answer", "text": "Los clariti 1 day de CooperVision son lentes de contacto desechables diarios fabricados con silicona hidrogel (somofilcon A). Ofrecen alta transmisi\u00f3n de ox\u00edgeno (Dk/t 86) y alto contenido de agua (56%), ideales para uso diario sin mantenimiento."}}, {"@type": "Question", "name": "\u00bfSon mejores los clariti 1 day que los 1-DAY ACUVUE Moist?", "acceptedAnswer": {"@type": "Answer", "text": "Ambos son excelentes lentes diarios. clariti 1 day usa silicona hidrogel (mayor ox\u00edgeno, Dk/t 86) mientras que 1-DAY ACUVUE Moist usa hidrogel est\u00e1ndar (Dk/t 33) pero con la tecnolog\u00eda LACREON de hidrataci\u00f3n. Para uso prolongado, clariti 1 day gana en ox\u00edgeno. Para comodidad inicial, muchos prefieren ACUVUE Moist. Ambos est\u00e1n disponibles en ContactGo."}}, {"@type": "Question", "name": "\u00bfclariti 1 day necesita soluci\u00f3n de limpieza?", "acceptedAnswer": {"@type": "Answer", "text": "No. Al ser lentes desechables diarios, se abren al comenzar el d\u00eda y se descartan al terminar. No necesitan estuche ni soluci\u00f3n. Esto los hace la opci\u00f3n m\u00e1s higi\u00e9nica y conveniente."}}] },
          { "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "clariti® 1 day precio en República Dominicana 2026", "item": "https://www.contactgo.net/blog/clariti-1-day-precio-republica-dominicana" }
            ] }
        ]) }} />

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">clariti® 1 day precio en República Domin</span>
        </div>

        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">💰 Precios 2026</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">clariti® 1 day precio en República Dominicana 2026</h1>

        <div className="flex items-center gap-3 mb-5 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
          <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Precios consultados el 24 de noviembre de 2026 · Entrega en toda RD · ⏱ 6 min</p></div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 text-sm list-decimal list-inside">
            <li key="0"><a href="#precios" className="text-primary-600 hover:underline">Precios de toda la línea clariti</a></li>
            <li key="1"><a href="#que-es" className="text-primary-600 hover:underline">¿Qué son los clariti 1 day?</a></li>
            <li key="2"><a href="#vs-acuvue" className="text-primary-600 hover:underline">clariti vs 1-DAY ACUVUE Moist</a></li>
            <li key="3"><a href="#sin-solucion" className="text-primary-600 hover:underline">Sin solución — la ventaja diaria</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </div>
        </div>

        <div className="space-y-3 mb-6">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Precios actuales en ContactGo</p>
            <Link href="/producto/clariti-1-day-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-4 border-2 border-green-100 rounded-2xl hover:border-green-300 hover:shadow-sm transition-all group bg-green-50/20">
              <div><p className="font-bold text-gray-900 text-sm">clariti® 1 day 30u</p><p className="text-xs text-gray-500">Esférico — más popular</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precioEsferico)}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/clariti-1-day-toric-lentes-contacto-diarios-astigmatismo-dominicana" className="flex items-center justify-between p-4 border-2 border-green-100 rounded-2xl hover:border-green-300 hover:shadow-sm transition-all group bg-green-50/20">
              <div><p className="font-bold text-gray-900 text-sm">clariti® 1 day toric 30u</p><p className="text-xs text-gray-500">Para astigmatismo</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precioTorico)}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana" className="flex items-center justify-between p-4 border-2 border-green-100 rounded-2xl hover:border-green-300 hover:shadow-sm transition-all group bg-green-50/20">
              <div><p className="font-bold text-gray-900 text-sm">clariti® 1 day multifocal 30u</p><p className="text-xs text-gray-500">Para presbicia</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precioMultifocal)}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>

          <p className="text-[11px] text-gray-400 text-center">*Canales de distribución autorizados · Entrega según tipo de lente y destino</p>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>Los <strong>clariti® 1 day</strong> de CooperVision son lentes de contacto desechables diarios de silicona hidrogel — una categoría que combina la máxima higiene (descartable cada día) con la alta transmisión de oxígeno de los materiales premium. Disponibles en tres versiones en ContactGo: esférico, tórico y multifocal, con plazo según el tipo de lente y el destino.</p>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Precios completos — Tabla actualizada junio 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-gray-50"><th className="p-3 text-left border border-gray-100 font-bold">Producto</th><th className="p-3 text-right border border-gray-100 font-bold">Precio RD$</th></tr></thead>
                <tbody>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/clariti-1-day-lentes-contacto-diarios-dominicana" className="font-medium text-primary-600 hover:underline text-sm">clariti® 1 day 30u</Link><span className="ml-2 text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded-full font-bold">Esférico — más popular</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precioEsferico)}</td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/clariti-1-day-toric-lentes-contacto-diarios-astigmatismo-dominicana" className="font-medium text-primary-600 hover:underline text-sm">clariti® 1 day toric 30u</Link><span className="ml-2 text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded-full font-bold">Para astigmatismo</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precioTorico)}</td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana" className="font-medium text-primary-600 hover:underline text-sm">clariti® 1 day multifocal 30u</Link><span className="ml-2 text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded-full font-bold">Para presbicia</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precioMultifocal)}</td>
              </tr>

                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">{getShippingPolicyText()} Los precios de producto se consultan en cada ficha.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Cómo comprar con entrega en toda República Dominicana?</h2>
            <div className="space-y-3">
              {[
                { paso: '1', titulo: 'Selecciona tu producto', desc: 'Haz clic en cualquier producto de arriba o visita el catálogo completo.' },
                { paso: '2', titulo: 'Elige tu graduación', desc: 'Ingresa los valores SPH (y CYL/AXIS si aplica) de tu receta óptica.' },
                { paso: '3', titulo: 'Paga con AZUL', desc: 'Pago seguro con tarjeta VISA o Mastercard a través de AZUL/Banco Popular.' },
                { paso: '4', titulo: 'Entrega según tipo de lente y destino', desc: getDeliveryPolicyText() },
              ].map(s => (
                <div key={s.paso} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">{s.paso}</div>
                  <div><p className="font-bold text-gray-900 text-sm">{s.titulo}</p><p className="text-xs text-gray-600">{s.desc}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Preguntas frecuentes</h2>
            <div className="space-y-3">
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto cuestan los clariti 1 day en República Dominicana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">En ContactGo: clariti 1 day esférico {formatPrecio(precioEsferico)} (caja 30), toric {formatPrecio(precioTorico)} (caja 30) y multifocal {formatPrecio(precioMultifocal)} (caja 30). {getDeliveryPolicyText()}</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué son los clariti 1 day?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Los clariti 1 day de CooperVision son lentes de contacto desechables diarios fabricados con silicona hidrogel (somofilcon A). Ofrecen alta transmisión de oxígeno (Dk/t 86) y alto contenido de agua (56%), ideales para uso diario sin mantenimiento.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Son mejores los clariti 1 day que los 1-DAY ACUVUE Moist?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Ambos son excelentes lentes diarios. clariti 1 day usa silicona hidrogel (mayor oxígeno, Dk/t 86) mientras que 1-DAY ACUVUE Moist usa hidrogel estándar (Dk/t 33) pero con la tecnología LACREON de hidratación. Para uso prolongado, clariti 1 day gana en oxígeno. Para comodidad inicial, muchos prefieren ACUVUE Moist. Ambos están disponibles en ContactGo.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿clariti 1 day necesita solución de limpieza?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">No. Al ser lentes desechables diarios, se abren al comenzar el día y se descartan al terminar. No necesitan estuche ni solución. Esto los hace la opción más higiénica y conveniente.</p>
          </details>

            </div>
          </section>

          <div className="grid gap-2">
            <h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>
            <Link href="/blog/lentes-diarios-vs-mensuales" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes diarios vs mensuales</p><p className="text-xs text-gray-500 mt-0.5">¿Cuál tipo es para ti?</p></Link>
            <Link href="/blog/acuvue-moist-1-day-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ 1-DAY ACUVUE Moist precio RD</p><p className="text-xs text-gray-500 mt-0.5">Alternativa diaria J&J</p></Link>
            <Link href="/blog/biofinity-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Biofinity precio RD</p><p className="text-xs text-gray-500 mt-0.5">Alternativa mensual CooperVision</p></Link>
            <Link href="/marca/coopervision" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Todos los productos CooperVision</p><p className="text-xs text-gray-500 mt-0.5">Biofinity, Avaira, Proclear y más</p></Link>

          </div>
        </div>

        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <p className="font-bold text-gray-900 text-sm mb-0.5">Información verificada</p>
          <p className="text-gray-600 text-sm">Precios verificados por el Equipo ContactGo · Actualizado el 24 de noviembre de 2026</p>
        </div>

        <div className="mt-8 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Entrega de clariti 1 day según tipo de lente y destino</h3>
          <p className="text-sm text-gray-600 mb-4">Canales de distribución autorizados · Pago seguro con AZUL/Banco Popular</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo completo →</Link>
            <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta</Link>
            <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Pedir por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
