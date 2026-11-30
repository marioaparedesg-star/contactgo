export const dynamic = 'force-dynamic'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogCatalogPrice from '@/components/blog/BlogCatalogPrice'
import { getBlogProduct, formatBlogPrice } from '@/lib/precios-blog'

export const metadata: Metadata = {
  title: 'Avaira Vitality precio en República Dominicana 2026 — ContactGo',
  description: 'Precio de Avaira Vitality en RD: esférico precio actualizado en la ficha del producto · tórico precio actualizado en la ficha del producto. Lentes mensuales CooperVision certificados. Esférico: 24-72h · Tórico: 25 a 45 días en toda República Dominicana.',
  alternates: { canonical: 'https://www.contactgo.net/blog/avaira-vitality-precio-republica-dominicana' },
  openGraph: {
    type: 'article', title: 'Avaira Vitality® precio en República Dominicana 2026',
    description: 'Precio de Avaira Vitality en RD: esférico precio actualizado en la ficha del producto · tórico precio actualizado en la ficha del producto. Lentes mensuales CooperVision certificados. Esférico: 24-72h · Tórico: 25 a 45 días en toda República Dominicana.',
    url: 'https://www.contactgo.net/blog/avaira-vitality-precio-republica-dominicana',
    siteName: 'ContactGo', locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/avaira-vitality-precio-republica-dominicana.webp', width: 1200, height: 630, alt: 'Avaira Vitality® precio en República Dominicana 2026' }],
  },
}

export default async function Page() {
  const blogProducts = (await Promise.all(["avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana","avaira-vitality-toric-lentes-astigmatismo-dominicana"].map(getBlogProduct))).filter(Boolean)
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <section className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4"><h2 className="mb-3 text-lg font-bold text-gray-900">Precios vigentes en el catálogo de ContactGo</h2>{blogProducts.length ? <ul className="space-y-2">{blogProducts.map(product => <li key={product!.slug} className="flex flex-wrap items-center justify-between gap-2 text-sm"><span className="text-gray-700">{product!.nombre}</span><strong className="text-gray-900">{formatBlogPrice(product!.precio)}</strong></li>)}</ul> : <p className="text-sm text-gray-600">Consulta los precios y la disponibilidad en las fichas de producto.</p>}<p className="mt-3 text-xs text-gray-500">Los precios se consultan desde el catálogo y se actualizan cuando cambia la ficha del producto.</p></section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Article",
            "headline": "Avaira Vitality® precio en República Dominicana 2026",
            "description": "Precio de Avaira Vitality en RD: esférico precio actualizado en la ficha del producto · tórico precio actualizado en la ficha del producto. Lentes mensuales CooperVision certificados. Esférico: 24-72h · Tórico: 25 a 45 días en toda República Dominicana.",
            "author": { "@type": "Organization", "name": "Equipo ContactGo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-28", "dateModified": "2026-06-28",
            "url": "https://www.contactgo.net/blog/avaira-vitality-precio-republica-dominicana", "inLanguage": "es-DO" },
          { "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [{"@type":"Question","name":'¿Cuánto cuestan los Avaira Vitality en República Dominicana?',"acceptedAnswer":{"@type":"Answer","text":'En ContactGo: Avaira Vitality esférico precio actualizado en la ficha del producto la caja de 6 (mensual) y Avaira Vitality Toric precio actualizado en la ficha del producto la caja de 6. Son los lentes mensuales de silicona hidrogel con mejor precio por día de uso disponibles en RD (~precio actualizado en la ficha del producto/día).'}},{"@type":"Question","name":'¿Son buenos los Avaira Vitality?',"acceptedAnswer":{"@type":"Answer","text":'Sí. Fabricados por CooperVision (la misma empresa del Biofinity), usan la tecnología Aquaform que retiene agua naturalmente. Con un Dk/t de 100, transmiten suficiente oxígeno para uso diario cómodo. Son una excelente relación calidad-precio.'}},{"@type":"Question","name":'¿Avaira Vitality o Biofinity — cuál es mejor?',"acceptedAnswer":{"@type":"Answer","text":'Depende de tu prioridad. Avaira Vitality es más económico (precio actualizado en la ficha del producto vs precio actualizado en la ficha del producto). Biofinity tiene mayor Dk/t (160 vs 100). Para uso diario normal (hasta 10h), Avaira Vitality es suficiente. Para uso muy intensivo (12h+), Biofinity puede ser más cómodo.'}},{"@type":"Question","name":'¿Dónde comprar Avaira Vitality certificados en RD?',"acceptedAnswer":{"@type":"Answer","text":'En ContactGo tienes Avaira Vitality y Avaira Vitality Toric directo del fabricante de CooperVision con entrega en 24 a 72 horas para Avaira Vitality esférico; 25 a 45 días para Avaira Vitality Toric. Pago seguro con AZUL/Banco Popular.'}}] },
          { "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "Avaira Vitality® precio en República Dominicana 20", "item": "https://www.contactgo.net/blog/avaira-vitality-precio-republica-dominicana" }
            ] }
        ]) }} />

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600 truncate">Avaira Vitality® precio en República Dominica</span>
        </div>

        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">💰 Precios 2026</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Avaira Vitality® precio en República Dominicana 2026</h1>

        <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
          <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p>
          <p className="text-xs text-gray-500">Especialistas en salud visual · ⏱ 6 min · Actualizado junio 2026</p></div>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 text-sm list-decimal list-inside">
            <li key="0"><a href="#precios" className="text-primary-600 hover:underline">Precios en RD</a></li>
            <li key="1"><a href="#que-es" className="text-primary-600 hover:underline">¿Qué son los Avaira Vitality?</a></li>
            <li key="2"><a href="#vs" className="text-primary-600 hover:underline">Avaira Vitality vs Biofinity</a></li>
            <li key="3"><a href="#productos" className="text-primary-600 hover:underline">Disponibles en ContactGo</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>Los <strong>Avaira Vitality®</strong> de CooperVision son lentes de contacto mensuales de silicona hidrogel que ofrecen una excelente relación calidad-precio en República Dominicana. Con el menor precio por día de uso de los mensuales premium disponibles en ContactGo, son una opción inteligente para quienes buscan calidad sin gastar de más.</p>
        <section id="precios">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Precios de Avaira Vitality en RD — Junio 2026</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead><tr className="bg-green-50"><th className="p-3 text-left border border-gray-100 font-bold">Producto</th><th className="p-3 text-center border border-gray-100 font-bold">Tipo</th><th className="p-3 text-right border border-gray-100 font-bold">Precio RD$</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="p-3 border border-gray-100"><Link href="/producto/avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" className="text-primary-600 font-medium hover:underline">Avaira Vitality® 6u</Link></td><td className="p-3 border border-gray-100 text-center text-gray-500">Esférico mensual</td><td className="p-3 border border-gray-100 text-right font-black"><BlogCatalogPrice slug="avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" /></td></tr>
                <tr className="bg-gray-50"><td className="p-3 border border-gray-100"><Link href="/producto/avaira-vitality-toric-lentes-astigmatismo-dominicana" className="text-primary-600 font-medium hover:underline">Avaira Vitality® Toric 6u</Link></td><td className="p-3 border border-gray-100 text-center text-gray-500">Tórico mensual</td><td className="p-3 border border-gray-100 text-right font-black"><BlogCatalogPrice slug="avaira-vitality-toric-lentes-astigmatismo-dominicana" /></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">*Precio por caja de 6 lentes. ~precio actualizado en la ficha del producto/día por ojo (esférico). Actualizado junio 2026.</p>
        </section>
        <section id="que-es">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Qué son los Avaira Vitality?</h2>
          <p>Avaira Vitality es la línea de lentes mensuales de silicona hidrogel de CooperVision — la misma empresa que fabrica los populares Biofinity. Usan la tecnología <strong>Aquaform®</strong> (la misma base que los Biofinity pero en una versión de precio más accesible) que naturalmente retiene el agua en el material sin necesidad de recubrimientos adicionales.</p>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {[
              { label: 'Material', value: 'Enfilcon A (silicona hidrogel)' },
              { label: 'Reemplazo', value: 'Mensual (30 días)' },
              { label: 'Dk/t', value: '100 — alto' },
              { label: 'Contenido agua', value: '46%' },
              { label: 'Radio base', value: '8.5 mm' },
              { label: 'Diámetro', value: '14.0 mm' },
            ].map((spec, i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-3">
                <p className="text-xs text-gray-500">{spec.label}</p>
                <p className="text-sm font-bold text-gray-900 mt-0.5">{spec.value}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="vs">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Avaira Vitality vs Biofinity — ¿Cuál elegir?</h2>
          <p>Ambos son de CooperVision y usan tecnología Aquaform. La diferencia principal está en el precio y en algunos parámetros técnicos:</p>
          <div className="overflow-x-auto mt-3">
            <table className="w-full text-sm border-collapse">
              <thead><tr className="bg-gray-50"><th className="p-3 text-left border border-gray-100 font-bold">Característica</th><th className="p-3 text-center border border-gray-100 font-bold text-green-700">Avaira Vitality</th><th className="p-3 text-center border border-gray-100 font-bold text-blue-700">Biofinity</th></tr></thead>
              <tbody>
                {[
                  ['Material', 'Enfilcon A', 'Comfilcon A'],
                  ['Dk/t (oxígeno)', '100', '160 ⭐'],
                  ['Precio en RD (6u)', 'precio actualizado en la ficha del producto ⭐', 'precio actualizado en la ficha del producto'],
                  ['Precio por día', '~precio actualizado en la ficha del producto ⭐', '~precio actualizado en la ficha del producto'],
                  ['Reemplazo', 'Mensual', 'Mensual'],
                  ['Disponible tórico', '✅ Avaira Toric', '✅ Biofinity Toric'],
                ].map(([c, v1, v2], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-3 border border-gray-100 font-medium">{c}</td>
                    <td className="p-3 border border-gray-100 text-center text-green-700">{v1}</td>
                    <td className="p-3 border border-gray-100 text-center text-blue-700">{v2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm bg-gray-50 rounded-xl p-3 mt-4"><strong>Resumen:</strong> Avaira Vitality es el más económico (~precio actualizado en la ficha del producto/día). Biofinity tiene mayor Dk/t (160 vs 100). Si el precio por día es tu prioridad, Avaira Vitality. Si quieres el máximo oxígeno disponible en mensual, Biofinity.</p>
        </section>

          <section id="productos">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — Esférico: 24-72h · Tórico: 25 a 45 días</h2>
            <div className="space-y-2">
            <Link href="/producto/avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Avaira Vitality® 6u</p><p className="text-xs text-gray-500">Esférico mensual CooperVision</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><BlogCatalogPrice slug="avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" /></span></Link>
            <Link href="/producto/avaira-vitality-toric-lentes-astigmatismo-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Avaira Vitality® Toric 6u</p><p className="text-xs text-gray-500">Tórico mensual para astigmatismo</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><BlogCatalogPrice slug="avaira-vitality-toric-lentes-astigmatismo-dominicana" /></span></Link>
            <Link href="/producto/biofinity-lentes-contacto-mensuales-coopervision-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Biofinity® 6u</p><p className="text-xs text-gray-500">Mensual premium CooperVision</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><BlogCatalogPrice slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" /></span></Link>
            </div>
            <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
          </section>

          <section id="faq">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
            <div className="space-y-3">
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto cuestan los Avaira Vitality en República Dominicana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">En ContactGo: Avaira Vitality esférico precio actualizado en la ficha del producto la caja de 6 (mensual) y Avaira Vitality Toric precio actualizado en la ficha del producto la caja de 6. Son los lentes mensuales de silicona hidrogel con mejor precio por día de uso disponibles en RD (~precio actualizado en la ficha del producto/día).</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Son buenos los Avaira Vitality?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí. Fabricados por CooperVision (la misma empresa del Biofinity), usan la tecnología Aquaform que retiene agua naturalmente. Con un Dk/t de 100, transmiten suficiente oxígeno para uso diario cómodo. Son una excelente relación calidad-precio.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Avaira Vitality o Biofinity — cuál es mejor?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Depende de tu prioridad. Avaira Vitality es más económico (precio actualizado en la ficha del producto vs precio actualizado en la ficha del producto). Biofinity tiene mayor Dk/t (160 vs 100). Para uso diario normal (hasta 10h), Avaira Vitality es suficiente. Para uso muy intensivo (12h+), Biofinity puede ser más cómodo.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Dónde comprar Avaira Vitality certificados en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">En ContactGo tienes Avaira Vitality y Avaira Vitality Toric directo del fabricante de CooperVision con entrega en 24 a 72 horas para Avaira Vitality esférico; 25 a 45 días para Avaira Vitality Toric. Pago seguro con AZUL/Banco Popular.</p>
          </details>
            </div>
          </section>

          <div className="grid gap-2">
            <h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>
            <Link href="/blog/biofinity-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Biofinity precio en RD</p><p className="text-xs text-gray-500 mt-0.5">La alternativa premium de CooperVision</p></Link>
            <Link href="/blog/lentes-diarios-vs-mensuales" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes diarios vs mensuales</p><p className="text-xs text-gray-500 mt-0.5">¿Qué tipo es mejor para ti?</p></Link>
            <Link href="/blog/lentes-astigmatismo-precio-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes tóricos precio en RD</p><p className="text-xs text-gray-500 mt-0.5">Todas las opciones para astigmatismo</p></Link>
            <Link href="/marca/coopervision" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Todos los productos CooperVision</p><p className="text-xs text-gray-500 mt-0.5">Biofinity, Avaira, Proclear y más</p></Link>
          </div>
        </div>

        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <p className="font-bold text-gray-900 text-sm mb-0.5">Información verificada</p>
          <p className="text-gray-600 text-sm">Equipo ContactGo · Actualizado junio 2026</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6 text-sm text-amber-900">
          <strong>⚠️ Aviso médico:</strong> Este artículo es informativo y no sustituye la consulta profesional. Ante molestias oculares, consulta a tu especialista.
        </div>

        <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Consulta el plazo de entrega según la versión</h3>
          <p className="text-sm text-gray-500 mb-4">directo del fabricante · Directo del fabricante · Pago seguro con AZUL</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo →</Link>
            <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta</Link>
            <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
