export const dynamic = 'force-dynamic'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import BlogCatalogPrice from '@/components/blog/BlogCatalogPrice'
import { getBlogProduct, formatBlogPrice } from '@/lib/precios-blog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bausch+Lomb ULTRA precio en RD 2026 — ContactGo',
  description: 'Precio de Bausch+Lomb ULTRA en República Dominicana. Esférico precio actualizado en la ficha del producto · Astigmatism precio actualizado en la ficha del producto · Presbyopia precio actualizado en la ficha del producto. Biotrue ONEday precio actualizado en la ficha del producto. Entrega según el tipo de lente.',
  alternates: { canonical: 'https://www.contactgo.net/blog/bausch-lomb-ultra-precio-republica-dominicana' },
  openGraph: {
    type: 'article', title: 'Bausch+Lomb ULTRA® precio en República Dominicana 2026',
    description: 'Precio de Bausch+Lomb ULTRA en República Dominicana. Esférico precio actualizado en la ficha del producto · Astigmatism precio actualizado en la ficha del producto · Presbyopia precio actualizado en la ficha del producto. Biotrue ONEday precio actualizado en la ficha del producto. Entrega según el tipo de lente.',
    url: 'https://www.contactgo.net/blog/bausch-lomb-ultra-precio-republica-dominicana',
    siteName: 'ContactGo', locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/bausch-lomb-ultra-precio-republica-dominicana.webp', width: 1200, height: 630, alt: 'Bausch+Lomb ULTRA® precio en República Dominicana 2026' }],
  },
}

export default async function Page() {
  const blogProducts = (await Promise.all(["bausch-lomb-ultra-lentes-contacto-mensuales-dominicana","bausch-lomb-ultra-astigmatism-lentes-toricos-dominicana","bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana"].map(getBlogProduct))).filter(Boolean)
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <section className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4"><h2 className="mb-3 text-lg font-bold text-gray-900">Precios vigentes en el catálogo de ContactGo</h2>{blogProducts.length ? <ul className="space-y-2">{blogProducts.map(product => <li key={product!.slug} className="flex flex-wrap items-center justify-between gap-2 text-sm"><span className="text-gray-700">{product!.nombre}</span><strong className="text-gray-900">{formatBlogPrice(product!.precio)}</strong></li>)}</ul> : <p className="text-sm text-gray-600">Consulta los precios y la disponibilidad en las fichas de producto.</p>}<p className="mt-3 text-xs text-gray-500">Los precios se consultan desde el catálogo y se actualizan cuando cambia la ficha del producto.</p></section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Article",
            "headline": "Bausch+Lomb ULTRA® precio en República Dominicana 2026",
            "description": "Precio de Bausch+Lomb ULTRA en República Dominicana. Esférico precio actualizado en la ficha del producto · Astigmatism precio actualizado en la ficha del producto · Presbyopia precio actualizado en la ficha del producto. Biotrue ONEday precio actualizado en la ficha del producto. Entrega según el tipo de lente.",
            "author": { "@type": "Organization", "name": "Equipo ContactGo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-20", "dateModified": "2026-06-20",
            "url": "https://www.contactgo.net/blog/bausch-lomb-ultra-precio-republica-dominicana", "inLanguage": "es-DO" },
          { "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [{"@type": "Question", "name": "\u00bfCu\u00e1nto cuestan los Bausch+Lomb ULTRA en Rep\u00fablica Dominicana?", "acceptedAnswer": {"@type": "Answer", "text": "En ContactGo: Bausch+Lomb ULTRA esf\u00e9rico consulta la ficha del producto (caja de 6), ULTRA for Astigmatism consulta la ficha del producto (caja de 6), ULTRA for Presbyopia consulta la ficha del producto (caja de 6), y Biotrue ONEday precio actualizado en la ficha del producto (30u diario)."}}, {"@type": "Question", "name": "\u00bfQu\u00e9 tecnolog\u00eda tienen los Bausch+Lomb ULTRA?", "acceptedAnswer": {"@type": "Answer", "text": "Los Bausch+Lomb ULTRA usan la tecnolog\u00eda patentada MoistureSeal\u00ae que retiene 95% de la humedad inicial durante 16 horas de uso. El material es monometacrilato de 2-hidroxietilo (2-HEMA), un hidrogel de silicona de \u00faltima generaci\u00f3n."}}, {"@type": "Question", "name": "\u00bfSon buenos los Bausch+Lomb ULTRA para ojos secos?", "acceptedAnswer": {"@type": "Answer", "text": "S\u00ed. La tecnolog\u00eda MoistureSeal es especialmente efectiva para personas con tendencia a ojos secos. Es uno de los lentes m\u00e1s recomendados para uso en ambientes de aire acondicionado o frente a pantallas prolongadas."}}, {"@type": "Question", "name": "\u00bfD\u00f3nde comprar Bausch+Lomb ULTRA certificados en RD?", "acceptedAnswer": {"@type": "Answer", "text": "En ContactGo todos los Bausch+Lomb son directo del fabricante, sellados de f\u00e1brica. Entregamos en 24 a 72 horas en toda Rep\u00fablica Dominicana con pago seguro mediante AZUL/Banco Popular."}}] },
          { "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "Bausch+Lomb ULTRA® precio en República Dominicana 2026", "item": "https://www.contactgo.net/blog/bausch-lomb-ultra-precio-republica-dominicana" }
            ] }
        ]) }} />

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Bausch+Lomb ULTRA® precio en República D</span>
        </div>

        <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">💰 Precios 2026</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Bausch+Lomb ULTRA® precio en República Dominicana 2026</h1>

        <div className="flex items-center gap-3 mb-5 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
          <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Precios actualizados junio 2026 · Entrega en toda RD · ⏱ 6 min</p></div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 text-sm list-decimal list-inside">
            <li key="0"><a href="#precios" className="text-primary-600 hover:underline">Precios completos</a></li>
            <li key="1"><a href="#que-es" className="text-primary-600 hover:underline">¿Qué es BL ULTRA?</a></li>
            <li key="2"><a href="#moistureseal" className="text-primary-600 hover:underline">Tecnología MoistureSeal®</a></li>
            <li key="3"><a href="#linea" className="text-primary-600 hover:underline">Toda la línea B+L</a></li>
            <li key="4"><a href="#comprar" className="text-primary-600 hover:underline">Cómo comprar en RD</a></li>
            <li key="5"><a href="#faq" className="text-primary-600 hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </div>
        </div>

        <div className="space-y-3 mb-6">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Precios actuales en ContactGo</p>
            <Link href="/producto/bausch-lomb-ultra-lentes-contacto-mensuales-dominicana" className="flex items-center justify-between p-4 border-2 border-orange-100 rounded-2xl hover:border-orange-300 hover:shadow-sm transition-all group bg-orange-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Bausch+Lomb ULTRA® 6u</p><p className="text-xs text-gray-500">Esférico mensual</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="bausch-lomb-ultra-lentes-contacto-mensuales-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/bausch-lomb-ultra-astigmatism-lentes-toricos-dominicana" className="flex items-center justify-between p-4 border-2 border-orange-100 rounded-2xl hover:border-orange-300 hover:shadow-sm transition-all group bg-orange-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Bausch+Lomb ULTRA® for Astigmatism 6u</p><p className="text-xs text-gray-500">Para astigmatismo</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="bausch-lomb-ultra-astigmatism-lentes-toricos-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana" className="flex items-center justify-between p-4 border-2 border-orange-100 rounded-2xl hover:border-orange-300 hover:shadow-sm transition-all group bg-orange-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Bausch+Lomb ULTRA® for Presbyopia 6u</p><p className="text-xs text-gray-500">Para presbicia</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>
            <Link href="/producto/biotrue-oneday-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-4 border-2 border-orange-100 rounded-2xl hover:border-orange-300 hover:shadow-sm transition-all group bg-orange-50/20">
              <div><p className="font-bold text-gray-900 text-sm">Biotrue® ONEday 30u</p><p className="text-xs text-gray-500">Diario B+L</p></div>
              <div className="text-right shrink-0 ml-3"><p className="font-black text-gray-900"><BlogCatalogPrice slug="biotrue-oneday-lentes-contacto-diarios-dominicana" /></p><p className="text-[11px] text-primary-600 font-semibold group-hover:underline">Ver →</p></div>
            </Link>

          <p className="text-[11px] text-gray-400 text-center">*directo del fabricante · Directo del fabricante · Entrega según el tipo de lente en toda RD · Junio 2026</p>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>La línea <strong>Bausch+Lomb ULTRA®</strong> ofrece una de las mejores experiencias de uso prolongado disponibles en República Dominicana. Su tecnología patentada <strong>MoistureSeal®</strong> mantiene el 95% de la humedad inicial durante 16 horas — haciéndola especialmente popular entre usuarios que pasan muchas horas frente a pantallas.</p>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Precios completos — Tabla actualizada junio 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-gray-50"><th className="p-3 text-left border border-gray-100 font-bold">Producto</th><th className="p-3 text-right border border-gray-100 font-bold">Precio RD$</th></tr></thead>
                <tbody>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/bausch-lomb-ultra-lentes-contacto-mensuales-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Bausch+Lomb ULTRA® 6u</Link><span className="ml-2 text-[10px] bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-full font-bold">Esférico mensual</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="bausch-lomb-ultra-lentes-contacto-mensuales-dominicana" /></td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/bausch-lomb-ultra-astigmatism-lentes-toricos-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Bausch+Lomb ULTRA® for Astigmatism 6u</Link><span className="ml-2 text-[10px] bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-full font-bold">Para astigmatismo</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="bausch-lomb-ultra-astigmatism-lentes-toricos-dominicana" /></td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Bausch+Lomb ULTRA® for Presbyopia 6u</Link><span className="ml-2 text-[10px] bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-full font-bold">Para presbicia</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="bausch-lomb-ultra-presbyopia-lentes-multifocales-dominicana" /></td>
              </tr>
              <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-3"><Link href="/producto/biotrue-oneday-lentes-contacto-diarios-dominicana" className="font-medium text-primary-600 hover:underline text-sm">Biotrue® ONEday 30u</Link><span className="ml-2 text-[10px] bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-full font-bold">Diario B+L</span></td>
                <td className="py-3 text-right font-black text-gray-900"><BlogCatalogPrice slug="biotrue-oneday-lentes-contacto-diarios-dominicana" /></td>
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
                { paso: '4', titulo: 'Recibe en 24-72h', desc: 'Esféricos: 24 a 72 horas; tóricos: 25 a 45 días; multifocales: 1 a 5 días.' },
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
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto cuestan los Bausch+Lomb ULTRA en República Dominicana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">En ContactGo: Bausch+Lomb ULTRA esférico consulta la ficha del producto (caja de 6), ULTRA for Astigmatism consulta la ficha del producto (caja de 6), ULTRA for Presbyopia consulta la ficha del producto (caja de 6), y Biotrue ONEday precio actualizado en la ficha del producto (30u diario).</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué tecnología tienen los Bausch+Lomb ULTRA?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Los Bausch+Lomb ULTRA usan la tecnología patentada MoistureSeal® que retiene 95% de la humedad inicial durante 16 horas de uso. El material es monometacrilato de 2-hidroxietilo (2-HEMA), un hidrogel de silicona de última generación.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Son buenos los Bausch+Lomb ULTRA para ojos secos?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí. La tecnología MoistureSeal es especialmente efectiva para personas con tendencia a ojos secos. Es uno de los lentes más recomendados para uso en ambientes de aire acondicionado o frente a pantallas prolongadas.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Dónde comprar Bausch+Lomb ULTRA certificados en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">En ContactGo todos los Bausch+Lomb son directo del fabricante, directo del fabricante. Entregamos en 24 a 72 horas para esféricos en toda República Dominicana con pago seguro mediante AZUL/Banco Popular.</p>
          </details>

            </div>
          </section>

          <div className="grid gap-2">
            <h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>
            <Link href="/marca/bausch-lomb" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Todos los productos Bausch+Lomb en ContactGo</p><p className="text-xs text-gray-500 mt-0.5">ULTRA, Biotrue y más</p></Link>
            <Link href="/blog/air-optix-hydraglyde-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Air Optix HydraGlyde precio RD</p><p className="text-xs text-gray-500 mt-0.5">Alternativa mensual Alcon</p></Link>
            <Link href="/blog/biofinity-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Biofinity precio RD</p><p className="text-xs text-gray-500 mt-0.5">Alternativa mensual CooperVision</p></Link>
            <Link href="/blog/lentes-diarios-vs-mensuales" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Diarios vs mensuales</p><p className="text-xs text-gray-500 mt-0.5">¿Cuál tipo es para ti?</p></Link>

          </div>
        </div>

        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <p className="font-bold text-gray-900 text-sm mb-0.5">Información verificada</p>
          <p className="text-gray-600 text-sm">Precios verificados por el Equipo ContactGo · Actualizado junio 2026</p>
        </div>

        <div className="mt-8 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe tus lentes con plazos según su categoría</h3>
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
