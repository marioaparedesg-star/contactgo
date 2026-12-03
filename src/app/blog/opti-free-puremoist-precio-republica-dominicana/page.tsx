export const dynamic = 'force-dynamic'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import BlogCatalogPrice from '@/components/blog/BlogCatalogPrice'
import { getBlogProduct, formatBlogPrice } from '@/lib/precios-blog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Opti-Free Puremoist precio en RD 2026 — ContactGo',
  description: 'Precio de Opti-Free Puremoist en República Dominicana: precio actualizado en la ficha del producto (90ml / 300ml). La mejor solución multipropósito de Alcon. Entrega 24 horas.',
  alternates: { canonical: 'https://www.contactgo.net/blog/opti-free-puremoist-precio-republica-dominicana' },
  openGraph: {
    type: 'article', title: 'Opti-Free® Puremoist precio en República Dominicana 2026',
    description: 'Precio de Opti-Free Puremoist en República Dominicana: precio actualizado en la ficha del producto (90ml / 300ml). La mejor solución multipropósito de Alcon. Entrega 24 horas.',
    url: 'https://www.contactgo.net/blog/opti-free-puremoist-precio-republica-dominicana',
    siteName: 'ContactGo', locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/opti-free-puremoist-precio-republica-dominicana.webp', width: 1200, height: 630, alt: 'Opti-Free® Puremoist precio en República Dominicana 2026' }],
  },
}

export default async function Page() {
  const blogProducts = (await Promise.all(["opti-free-puremoist-solucion-multiproposito-dominicana"].map(getBlogProduct))).filter(Boolean)
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <section className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4"><h2 className="mb-3 text-lg font-bold text-gray-900">Precios vigentes en el catálogo de ContactGo</h2>{blogProducts.length ? <ul className="space-y-2">{blogProducts.map(product => <li key={product!.slug} className="flex flex-wrap items-center justify-between gap-2 text-sm"><span className="text-gray-700">{product!.nombre}</span><strong className="text-gray-900">{formatBlogPrice(product!.precio)}</strong></li>)}</ul> : <p className="text-sm text-gray-600">Consulta los precios y la disponibilidad en las fichas de producto.</p>}<p className="mt-3 text-xs text-gray-500">Los precios se consultan desde el catálogo y se actualizan cuando cambia la ficha del producto.</p></section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Article",
            "headline": "Opti-Free® Puremoist precio en República Dominicana 2026",
            "description": "Precio de Opti-Free Puremoist en República Dominicana: precio actualizado en la ficha del producto (90ml / 300ml). La mejor solución multipropósito de Alcon. Entrega 24 horas.",
            "author": { "@type": "Organization", "name": "Equipo ContactGo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-20", "dateModified": "2026-06-20",
            "url": "https://www.contactgo.net/blog/opti-free-puremoist-precio-republica-dominicana", "inLanguage": "es-DO" },
          { "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [{"@type": "Question", "name": "\u00bfCu\u00e1nto cuesta el Opti-Free Puremoist en Rep\u00fablica Dominicana?", "acceptedAnswer": {"@type": "Answer", "text": "En ContactGo el Opti-Free Puremoist cuesta consulta la ficha para ver el precio y la presentación disponibles en presentaci\u00f3n de 90ml o 300ml al mismo precio."}}, {"@type": "Question", "name": "\u00bfPara qu\u00e9 sirve el Opti-Free Puremoist?", "acceptedAnswer": {"@type": "Answer", "text": "El Opti-Free Puremoist es una soluci\u00f3n multiprop\u00f3sito para lentes de contacto mensuales y quincenales. Limpia, desinfecta, aclara y almacena los lentes. Tambi\u00e9n aporta lubricaci\u00f3n adicional gracias a su f\u00f3rmula con HydraGlyde Moisture Matrix."}}, {"@type": "Question", "name": "\u00bfCu\u00e1nto dura un Opti-Free Puremoist 300ml?", "acceptedAnswer": {"@type": "Answer", "text": "Un frasco de 300ml dura aproximadamente 2-3 meses con uso normal (1-2 lentes mensuales). Es la opci\u00f3n m\u00e1s econ\u00f3mica por uso diario."}}, {"@type": "Question", "name": "\u00bfPuedo usar agua del grifo en lugar de Opti-Free?", "acceptedAnswer": {"@type": "Answer", "text": "No. El agua del grifo puede contener microorganismos como Acanthamoeba que causan infecciones oculares graves. Siempre usa soluci\u00f3n multiprop\u00f3sito espec\u00edfica para lentes de contacto como Opti-Free Puremoist, Dream Eye o Prolub."}}] },
          { "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "Opti-Free® Puremoist precio en República Dominicana 2026", "item": "https://www.contactgo.net/blog/opti-free-puremoist-precio-republica-dominicana" }
            ] }
        ]) }} />

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Opti-Free® Puremoist precio en República</span>
        </div>

        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">💰 Precios 2026</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Opti-Free® Puremoist precio en República Dominicana 2026</h1>

        <div className="flex items-center gap-3 mb-5 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
          <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Precios actualizados junio 2026 · Entrega en toda RD · ⏱ 6 min</p></div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 text-sm list-decimal list-inside">
            <li key="0"><a href="#precios" className="text-primary-600 hover:underline">Precios en RD</a></li>
            <li key="1"><a href="#que-es" className="text-primary-600 hover:underline">¿Para qué sirve el Opti-Free?</a></li>
            <li key="2"><a href="#vs" className="text-primary-600 hover:underline">Opti-Free vs Dream Eye vs Prolub</a></li>
            <li key="3"><a href="#uso" className="text-primary-600 hover:underline">Cómo usarlo correctamente</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </div>
        </div>

        <div className="space-y-3 mb-6">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Precios actuales en ContactGo</p>
            <Link href="/producto/opti-free-puremoist-solucion-multiproposito-dominicana" className="flex items-center justify-between p-4 border-2 border-blue-100 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group bg-blue-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Opti-Free Puremoist 90ml</p><p className="text-xs text-gray-500">Para llevar</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="opti-free-puremoist-solucion-multiproposito-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/opti-free-puremoist-solucion-multiproposito-dominicana" className="flex items-center justify-between p-4 border-2 border-blue-100 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group bg-blue-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Opti-Free Puremoist 300ml</p><p className="text-xs text-gray-500">Mayor rendimiento</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="opti-free-puremoist-solucion-multiproposito-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/dream-eye-solucion-lentes-contacto-dominicana" className="flex items-center justify-between p-4 border-2 border-blue-100 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group bg-blue-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Dream Eye Solución 80ml</p><p className="text-xs text-gray-500">Alternativa accesible</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="dream-eye-solucion-lentes-contacto-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/prolub-hyfresh-solucion-multiproposito-dominicana" className="flex items-center justify-between p-4 border-2 border-blue-100 rounded-2xl hover:border-blue-300 hover:shadow-sm transition-all group bg-blue-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Prolub Hyfresh 60ml</p><p className="text-xs text-gray-500">Alta hidratación</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="prolub-hyfresh-solucion-multiproposito-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>

          <p className="text-[11px] text-gray-400 text-center">*directo del fabricante · Directo del fabricante · Entrega 24 horas en toda RD · Junio 2026</p>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>El <strong>Opti-Free® Puremoist</strong> de Alcon es la solución multipropósito más vendida en el mundo para lentes de contacto blandos — y en República Dominicana es la preferida por la mayoría de usuarios de lentes mensuales y quincenales. En ContactGo la encuentras en dos presentaciones: 90ml y 300ml, con entrega en 24 horas.</p>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Precios completos — Tabla actualizada junio 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-gray-50"><th className="p-3 text-left border border-gray-100 font-bold">Producto</th><th className="p-3 text-right border border-gray-100 font-bold">Precio RD$</th></tr></thead>
                <tbody>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/opti-free-puremoist-solucion-multiproposito-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Opti-Free Puremoist 90ml</Link><span className="ml-2 text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full font-bold">Para llevar</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="opti-free-puremoist-solucion-multiproposito-dominicana" /></td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/opti-free-puremoist-solucion-multiproposito-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Opti-Free Puremoist 300ml</Link><span className="ml-2 text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full font-bold">Mayor rendimiento</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="opti-free-puremoist-solucion-multiproposito-dominicana" /></td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/dream-eye-solucion-lentes-contacto-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Dream Eye Solución 80ml</Link><span className="ml-2 text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full font-bold">Alternativa accesible</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="dream-eye-solucion-lentes-contacto-dominicana" /></td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/prolub-hyfresh-solucion-multiproposito-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Prolub Hyfresh 60ml</Link><span className="ml-2 text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full font-bold">Alta hidratación</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="prolub-hyfresh-solucion-multiproposito-dominicana" /></td>
              </tr>

                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">*Precios incluyen entrega a toda República Dominicana. Actualizados junio 2026.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Cómo comprar con entrega en toda República Dominicana?</h2>
            <div className="space-y-3">
              {[
                { paso: '1', titulo: 'Selecciona tu producto', desc: 'Haz clic en cualquier producto de arriba o visita el catálogo completo.' },
                { paso: '2', titulo: 'Elige tu graduación', desc: 'Ingresa los valores SPH (y CYL/AXIS si aplica) de tu receta óptica.' },
                { paso: '3', titulo: 'Paga con AZUL', desc: 'Pago seguro con tarjeta VISA o Mastercard a través de AZUL/Banco Popular.' },
                { paso: '4', titulo: 'Recibe en 24 horas', desc: 'Entrega en 24 horas en todo el país.' },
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
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto cuesta el Opti-Free Puremoist en República Dominicana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">En ContactGo el Opti-Free Puremoist cuesta consulta la ficha para ver el precio y la presentación disponibles en presentación de 90ml o 300ml al mismo precio.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Para qué sirve el Opti-Free Puremoist?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">El Opti-Free Puremoist es una solución multipropósito para lentes de contacto mensuales y quincenales. Limpia, desinfecta, aclara y almacena los lentes. También aporta lubricación adicional gracias a su fórmula con HydraGlyde Moisture Matrix.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto dura un Opti-Free Puremoist 300ml?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Un frasco de 300ml dura aproximadamente 2-3 meses con uso normal (1-2 lentes mensuales). Es la opción más económica por uso diario.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo usar agua del grifo en lugar de Opti-Free?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">No. El agua del grifo puede contener microorganismos como Acanthamoeba que causan infecciones oculares graves. Siempre usa solución multipropósito específica para lentes de contacto como Opti-Free Puremoist, Dream Eye o Prolub.</p>
          </details>

            </div>
          </section>

          <div className="grid gap-2">
            <h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>
            <Link href="/soluciones" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Ver todas las soluciones disponibles</p><p className="text-xs text-gray-500 mt-0.5">Opti-Free, Dream Eye, Prolub</p></Link>
            <Link href="/blog/solucion-limpieza-lentes-contacto" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo elegir la mejor solución</p><p className="text-xs text-gray-500 mt-0.5">Guía completa de soluciones</p></Link>
            <Link href="/blog/como-usar-lentes-de-contacto-primera-vez" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo limpiar los lentes correctamente</p><p className="text-xs text-gray-500 mt-0.5">Guía para principiantes</p></Link>
            <Link href="/blog/dormir-con-lentes-de-contacto-riesgos" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Riesgos de no limpiar los lentes</p><p className="text-xs text-gray-500 mt-0.5">Por qué la higiene es crítica</p></Link>

          </div>
        </div>

        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <p className="font-bold text-gray-900 text-sm mb-0.5">Información verificada</p>
          <p className="text-gray-600 text-sm">Precios verificados por el Equipo ContactGo · Actualizado junio 2026</p>
        </div>

        <div className="mt-8 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe tus lentes en 24 horas en toda RD</h3>
          <p className="text-sm text-gray-600 mb-4">directo del fabricante · Directo del fabricante · Pago seguro con AZUL/Banco Popular</p>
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
