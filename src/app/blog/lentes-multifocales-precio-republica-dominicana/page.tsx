export const revalidate = 300
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { getPreciosActuales, formatPrecio } from '@/lib/precios-blog'
import { getShippingPolicyText, getDeliveryPolicyText } from '@/lib/contactgo-policy'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lentes multifocales precio en RD 2026 — Guía completa',
  description: 'Consulta los precios vigentes de lentes de contacto multifocales en el catálogo ContactGo. Disponibilidad y entrega según producto.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-multifocales-precio-republica-dominicana' },
  openGraph: {
    type: 'article', title: 'Lentes de contacto multifocales — Precios en República Dominicana 2026',
    description: 'Consulta los precios vigentes de lentes de contacto multifocales en el catálogo ContactGo. Disponibilidad y entrega según producto.',
    url: 'https://www.contactgo.net/blog/lentes-multifocales-precio-republica-dominicana',
    siteName: 'ContactGo', locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/lentes-multifocales-precio-republica-dominicana.webp', width: 1200, height: 630, alt: 'Lentes de contacto multifocales — Precios en República Dominicana 2026' }],
  },
}

export default async function Page() {
  const precios = await getPreciosActuales([
    'biofinity-multifocal-lentes-presbicia-coopervision-dominicana',
    'acuvue-oasys-multifocal-lentes-contacto-dominicana',
    'air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana',
    'clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana',
    'bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana',
    'proclear-multifocal-toric-lentes-contacto-dominicana',
  ])
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Article",
            "headline": "Lentes de contacto multifocales — Precios en República Dominicana 2026",
            "description": "Todos los lentes de contacto multifocales con precio en RD 2026. Biofinity Multi, ACUVUE, Air Optix, Proclear. Desde RD$4,450. Entrega de 1 a 5 días.",
            "author": { "@type": "Organization", "name": "Equipo ContactGo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-20", "dateModified": "2026-12-05",
            "url": "https://www.contactgo.net/blog/lentes-multifocales-precio-republica-dominicana", "inLanguage": "es-DO" },
          { "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [{"@type": "Question", "name": "\u00bfCu\u00e1nto cuestan los lentes multifocales en Rep\u00fablica Dominicana?", "acceptedAnswer": {"@type": "Answer", "text": `En ContactGo, Biofinity Multifocal: ${formatPrecio(precios['biofinity-multifocal-lentes-presbicia-coopervision-dominicana'])}; ACUVUE Oasys Multifocal: ${formatPrecio(precios['acuvue-oasys-multifocal-lentes-contacto-dominicana'])}; Air Optix HydraGlyde Multifocal: ${formatPrecio(precios['air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana'])}; clariti 1 day multifocal: ${formatPrecio(precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana'])}; Bausch+Lomb ULTRA for Presbyopia: ${formatPrecio(precios['bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana'])}; Proclear Multifocal Toric: ${formatPrecio(precios['proclear-multifocal-toric-lentes-contacto-dominicana'])}.`}}, {"@type": "Question", "name": "\u00bfQu\u00e9 son los lentes de contacto multifocales?", "acceptedAnswer": {"@type": "Answer", "text": "Son lentes dise\u00f1ados para personas con presbicia (vista cansada), generalmente mayores de 40 a\u00f1os. Permiten ver bien tanto de cerca como de lejos en un solo lente, sin necesidad de alternar entre gafas de lectura y distancia."}}, {"@type": "Question", "name": "\u00bfCu\u00e1l es el mejor lente multifocal en RD?", "acceptedAnswer": {"@type": "Answer", "text": "El Biofinity Multifocal es el m\u00e1s recomendado por especialistas en RD: Dk/t 160, tecnolog\u00eda Aquaform y disponible en ADD de +1.00 a +4.00. El ACUVUE Oasys Multifocal es la opci\u00f3n quincenal premium para quienes prefieren cambio m\u00e1s frecuente."}}, {"@type": "Question", "name": "\u00bfLos lentes multifocales son dif\u00edciles de adaptar?", "acceptedAnswer": {"@type": "Answer", "text": "El per\u00edodo de adaptaci\u00f3n es de 2-4 semanas. El cerebro aprende gradualmente a seleccionar el foco correcto seg\u00fan la distancia. La mayor\u00eda de usuarios se adapta completamente. Es importante seguir las instrucciones de tu optometrista durante la adaptaci\u00f3n."}}, {"@type": "Question", "name": "\u00bfHay lentes multifocales diarios en RD?", "acceptedAnswer": {"@type": "Answer", "text": `Sí. clariti 1 day multifocal está disponible en ContactGo a ${formatPrecio(precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana'])} la caja de 30 lentes. ${getDeliveryPolicyText()}`}}] },
          { "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "Lentes de contacto multifocales — Precios en República Dominicana 2026", "item": "https://www.contactgo.net/blog/lentes-multifocales-precio-republica-dominicana" }
            ] }
        ]) }} />

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Lentes de contacto multifocales — Precio</span>
        </div>

        <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">💰 Precios 2026</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Lentes de contacto multifocales — Precios en República Dominicana 2026</h1>

        <div className="flex items-center gap-3 mb-5 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
          <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Precios consultados el 24 de noviembre de 2026 · Entrega en toda RD · ⏱ 6 min</p></div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 text-sm list-decimal list-inside">
            <li key="0"><a href="#precios" className="text-primary-600 hover:underline">Tabla de precios multifocales</a></li>
            <li key="1"><a href="#que-son" className="text-primary-600 hover:underline">¿Qué son los lentes multifocales?</a></li>
            <li key="2"><a href="#marcas" className="text-primary-600 hover:underline">Todas las opciones disponibles</a></li>
            <li key="3"><a href="#adaptacion" className="text-primary-600 hover:underline">Período de adaptación</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </div>
        </div>

        <div className="space-y-3 mb-6">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Precios actuales en ContactGo</p>
            <Link href="/producto/biofinity-multifocal-lentes-presbicia-coopervision-dominicana" className="flex items-center justify-between p-4 border-2 border-teal-100 rounded-2xl hover:border-teal-300 hover:shadow-sm transition-all group bg-teal-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Biofinity® Multifocal 6u</p><p className="text-xs text-gray-500">Más vendido</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precios['biofinity-multifocal-lentes-presbicia-coopervision-dominicana'])}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/acuvue-oasys-multifocal-lentes-contacto-dominicana" className="flex items-center justify-between p-4 border-2 border-teal-100 rounded-2xl hover:border-teal-300 hover:shadow-sm transition-all group bg-teal-50/20">
              <div><p className="font-bold text-gray-900 text-sm">ACUVUE® OASYS® Multifocal 6u</p><p className="text-xs text-gray-500">Quincenal J&J</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precios['acuvue-oasys-multifocal-lentes-contacto-dominicana'])}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana" className="flex items-center justify-between p-4 border-2 border-teal-100 rounded-2xl hover:border-teal-300 hover:shadow-sm transition-all group bg-teal-50/20">
              <div><p className="font-bold text-gray-900 text-sm">AIR OPTIX® HydraGlyde® Multifocal 6u</p><p className="text-xs text-gray-500">Mensual Alcon</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precios['air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana'])}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            
            <Link href="/producto/clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana" className="flex items-center justify-between p-4 border-2 border-teal-100 rounded-2xl hover:border-teal-300 hover:shadow-sm transition-all group bg-teal-50/20">
              <div><p className="font-bold text-gray-900 text-sm">clariti® 1 day multifocal 30u</p><p className="text-xs text-gray-500">Diario accesible</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana'])}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana" className="flex items-center justify-between p-4 border-2 border-teal-100 rounded-2xl hover:border-teal-300 hover:shadow-sm transition-all group bg-teal-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Bausch+Lomb ULTRA® for Presbyopia 6u</p><p className="text-xs text-gray-500">Multifocal mensual</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precios['bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana'])}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            
            <Link href="/producto/proclear-multifocal-toric-lentes-presbicia-astigmatismo-dominicana" className="flex items-center justify-between p-4 border-2 border-teal-100 rounded-2xl hover:border-teal-300 hover:shadow-sm transition-all group bg-teal-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Proclear® Multifocal Toric 6u</p><p className="text-xs text-gray-500">Multi + astigmatismo</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900">{formatPrecio(precios['proclear-multifocal-toric-lentes-contacto-dominicana'])}</p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>

          <p className="text-[11px] text-gray-400 text-center">*Canales de distribución autorizados · Entrega de 1 a 5 días</p>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>Los <strong>lentes de contacto multifocales</strong> son la solución para personas con <strong>presbicia</strong> (vista cansada), una condición natural que aparece generalmente a partir de los 40 años. En ContactGo ofrecemos la mayor selección de lentes multifocales disponibles en República Dominicana, con Entrega de 1 a 5 días para multifocales estándar; los multifocales tóricos pueden requerir de 25 a 45 días.</p>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Precios completos — Tabla de referencia consultada el 24 de noviembre de 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-gray-50"><th className="p-3 text-left border border-gray-100 font-bold">Producto</th><th className="p-3 text-right border border-gray-100 font-bold">Precio RD$</th></tr></thead>
                <tbody>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/biofinity-multifocal-lentes-presbicia-coopervision-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Biofinity® Multifocal 6u</Link><span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded-full font-bold">Más vendido</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precios['biofinity-multifocal-lentes-presbicia-coopervision-dominicana'])}</td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/acuvue-oasys-multifocal-lentes-contacto-dominicana" className="font-medium text-primary-600 hover:underline text-sm">ACUVUE® OASYS® Multifocal 6u</Link><span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded-full font-bold">Quincenal J&J</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precios['acuvue-oasys-multifocal-lentes-contacto-dominicana'])}</td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana" className="font-medium text-primary-600 hover:underline text-sm">AIR OPTIX® HydraGlyde® Multifocal 6u</Link><span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded-full font-bold">Mensual Alcon</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precios['air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana'])}</td>
              </tr>
              
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana" className="font-medium text-primary-600 hover:underline text-sm">clariti® 1 day multifocal 30u</Link><span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded-full font-bold">Diario accesible</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana'])}</td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Bausch+Lomb ULTRA® for Presbyopia 6u</Link><span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded-full font-bold">Mensual</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precios['bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana'])}</td>
              </tr>
              
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/proclear-multifocal-toric-lentes-presbicia-astigmatismo-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Proclear® Multifocal Toric 6u</Link><span className="ml-2 text-[10px] bg-teal-50 text-teal-600 px-1.5 py-0.5 rounded-full font-bold">Multi + astigmatismo</span></td>
                <td className="py-3 text-right font-black text-gray-900">{formatPrecio(precios['proclear-multifocal-toric-lentes-contacto-dominicana'])}</td>
              </tr>

                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">{getShippingPolicyText()} Los precios de producto se consultan en la ficha correspondiente.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Cómo comprar con entrega en toda República Dominicana?</h2>
            <div className="space-y-3">
              {[
                { paso: '1', titulo: 'Selecciona tu producto', desc: 'Haz clic en cualquier producto de arriba o visita el catálogo completo.' },
                { paso: '2', titulo: 'Elige tu graduación', desc: 'Ingresa los valores SPH (y CYL/AXIS si aplica) de tu receta óptica.' },
                { paso: '3', titulo: 'Paga con AZUL', desc: 'Pago seguro con tarjeta VISA o Mastercard a través de AZUL/Banco Popular.' },
                { paso: '4', titulo: 'Entrega de 1 a 5 días', desc: 'El plazo estimado para multifocales estándar es de 1 a 5 días; los multifocales tóricos pueden requerir de 25 a 45 días.' },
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
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto cuestan los lentes multifocales en República Dominicana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Consulta los precios vigentes en el catálogo: Biofinity Multifocal {formatPrecio(precios['biofinity-multifocal-lentes-presbicia-coopervision-dominicana'])}, ACUVUE Oasys Multifocal {formatPrecio(precios['acuvue-oasys-multifocal-lentes-contacto-dominicana'])}, Air Optix HydraGlyde Multifocal {formatPrecio(precios['air-optix-hydraglyde-multifocal-lentes-presbicia-dominicana'])}, clariti 1 day multifocal {formatPrecio(precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana'])}, Bausch+Lomb ULTRA for Presbyopia {formatPrecio(precios['bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana'])} y Proclear Multifocal Toric {formatPrecio(precios['proclear-multifocal-toric-lentes-contacto-dominicana'])}.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué son los lentes de contacto multifocales?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Son lentes diseñados para personas con presbicia (vista cansada), generalmente mayores de 40 años. Permiten ver bien tanto de cerca como de lejos en un solo lente, sin necesidad de alternar entre gafas de lectura y distancia.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuál es el mejor lente multifocal en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">El Biofinity Multifocal es el más recomendado por especialistas en RD: Dk/t 160, tecnología Aquaform y disponible en ADD de +1.00 a +4.00. El ACUVUE Oasys Multifocal es la opción quincenal premium para quienes prefieren cambio más frecuente.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Los lentes multifocales son difíciles de adaptar?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">El período de adaptación es de 2-4 semanas. El cerebro aprende gradualmente a seleccionar el foco correcto según la distancia. La mayoría de usuarios se adapta completamente. Es importante seguir las instrucciones de tu optometrista durante la adaptación.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Hay lentes multifocales diarios en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí. El clariti 1 day multifocal está disponible en ContactGo a {formatPrecio(precios['clariti-1-day-multifocal-lentes-presbicia-diarios-dominicana'])} la caja de 30 lentes. {getDeliveryPolicyText()}</p>
          </details>

            </div>
          </section>

          <div className="grid gap-2">
            <h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>
            <Link href="/multifocales" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Ver todos los lentes multifocales</p><p className="text-xs text-gray-500 mt-0.5">Catálogo completo de presbicia</p></Link>
            <Link href="/blog/lentes-multifocales-presbicia-rd" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Guía completa de lentes multifocales</p><p className="text-xs text-gray-500 mt-0.5">Qué son y cómo funcionan</p></Link>
            <Link href="/blog/biofinity-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Biofinity Multifocal precio RD</p><p className="text-xs text-gray-500 mt-0.5">El más vendido en detalle</p></Link>
            <Link href="/receta" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Calculadora de receta gratuita</p><p className="text-xs text-gray-500 mt-0.5">Encuentra tu multifocal correcto</p></Link>

          </div>
        </div>

        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <p className="font-bold text-gray-900 text-sm mb-0.5">Información verificada</p>
          <p className="text-gray-600 text-sm">Precios contrastados con el catálogo el 24 de noviembre de 2026</p>
        </div>

        <div className="mt-8 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Lentes multifocales: Entrega de 1 a 5 días</h3>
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
