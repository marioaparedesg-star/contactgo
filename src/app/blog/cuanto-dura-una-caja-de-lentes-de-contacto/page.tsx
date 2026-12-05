export const revalidate = 300
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPreciosActuales, formatPrecio } from '@/lib/precios-blog'
export const metadata: Metadata = {
  title: '¿Cuánto dura una caja de lentes de contacto? — Guía completa 2026', description: 'Cuánto dura una caja de lentes de contacto según el tipo: diarios, quincenales, mensuales. Cuántas cajas necesitas al año y cuánto cuesta en República Dominicana.',
  alternates: { canonical: 'https://www.contactgo.net/blog/cuanto-dura-una-caja-de-lentes-de-contacto' },
  openGraph: { type: 'article', title: '¿Cuánto dura una caja de lentes de contacto? Todo lo que debes saber', description: 'Cuánto dura una caja de lentes de contacto según el tipo: diarios, quincenales, mensuales. Cuántas cajas necesitas al año y cuánto cuesta en República Dominicana.', url: 'https://www.contactgo.net/blog/cuanto-dura-una-caja-de-lentes-de-contacto', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/cuanto-dura-una-caja-de-lentes-de-contacto.webp', width: 1200, height: 630, alt: '¿Cuánto dura una caja de lentes de contacto? Todo lo que debes saber' }] },
}
export default async function Page() {
  const precios = await getPreciosActuales([
    'biofinity-lentes-contacto-mensuales-coopervision-dominicana',
    'acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana',
    '1-day-acuvue-moist-lentes-contacto-diarios-dominicana',
  ])
  const precioBiofinity = precios['biofinity-lentes-contacto-mensuales-coopervision-dominicana']
  const precioOasys = precios['acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana']
  const precioDiario = precios['1-day-acuvue-moist-lentes-contacto-diarios-dominicana']
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"¿Cuánto dura una caja de lentes de contacto? Todo lo que debes saber","description":"Cuánto dura una caja de lentes de contacto según el tipo: diarios, quincenales, mensuales. Cuántas cajas necesitas al año y cuánto cuesta en República Dominicana.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-12-05","url":"https://www.contactgo.net/blog/cuanto-dura-una-caja-de-lentes-de-contacto","inLanguage":"es-DO"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'¿Cuánto dura una caja de lentes de contacto mensuales?',"acceptedAnswer":{"@type":"Answer","text":`Una caja de 6 lentes mensuales dura 6 meses por ojo. Para ambos ojos necesitas 4 cajas al año. Con Biofinity a ${formatPrecio(precioBiofinity)} por caja, el gasto anual estimado es ${formatPrecio(precioBiofinity != null ? precioBiofinity * 4 : undefined)}, sin contar solución.`}},{"@type":"Question","name":'¿Cuánto dura una caja de ACUVUE Oasys?',"acceptedAnswer":{"@type":"Answer","text":`ACUVUE Oasys es quincenal. La caja trae 6 lentes y cubre aproximadamente 3 meses por ojo. Para ambos ojos, calcula 8 cajas al año. Precio vigente: ${formatPrecio(precioOasys)} por caja.`}},{"@type":"Question","name":'¿Cuántas cajas de lentes diarios necesito al mes?',"acceptedAnswer":{"@type":"Answer","text":'Para lentes diarios (30u), necesitas 1 caja por ojo por mes = 2 cajas mensuales para ambos ojos. Al año son 24 cajas. Los diarios no necesitan solución, lo que compensa parte del mayor costo por caja.'}},{"@type":"Question","name":'¿Los lentes mensuales duran realmente 30 días?',"acceptedAnswer":{"@type":"Answer","text":'Sí, exactamente 30 días desde que abres el blister — no 30 días de uso, sino 30 días calendario. Si lo abres el 1 de julio, lo descartarás el 31 de julio sin importar cuántos días lo hayas usado. Usar los lentes más tiempo del indicado aumenta el riesgo de infección.'}}]},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"¿Cuánto dura una caja de lentes de contacto? Todo ","item":"https://www.contactgo.net/blog/cuanto-dura-una-caja-de-lentes-de-contacto"}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">¿Cuánto dura una caja de lentes de conta</span></div>
    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">📦 Educación · Duración</span>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">¿Cuánto dura una caja de lentes de contacto? Todo lo que debes saber</h1>
    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
      <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
      <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Especialistas en salud visual · 6 min · Julio 2026</p></div>
    </div>
    <div className="space-y-8 text-gray-700 leading-relaxed">
      <p>Una de las preguntas más prácticas al comprar lentes: <strong>¿cuánto me dura una caja?</strong> Depende del tipo de lente. Aquí tienes los cálculos exactos para cada tipo disponible en ContactGo.</p>
    <section id="por-tipo">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Duración por tipo de lente</h2>
      <div className="space-y-3">
        <div className="border border-green-100 rounded-2xl p-4 bg-green-50/30">
          <h3 className="font-bold text-gray-900 mb-2">Lentes diarios — caja de 30 unidades</h3>
          <p className="text-sm text-gray-700">Cada lente se usa 1 día y se descarta. Una caja de 30 = <strong>30 días de uso por un ojo</strong>. Para ambos ojos necesitas 2 cajas = 60 días (2 meses).</p>
          <p className="text-sm font-bold text-green-700 mt-1">Ejemplos: 1-DAY ACUVUE Moist · clariti 1 day</p>
        </div>
        <div className="border border-blue-100 rounded-2xl p-4 bg-blue-50/30">
          <h3 className="font-bold text-gray-900 mb-2">Lentes quincenales — caja de 6 unidades</h3>
          <p className="text-sm text-gray-700">Cada lente dura 14 días desde que abres el blister. Una caja de 6 = <strong>3 pares = 6 semanas (1.5 meses)</strong> por ojo. Para ambos ojos, 2 cajas = 3 meses.</p>
          <p className="text-sm font-bold text-blue-700 mt-1">Ejemplo: ACUVUE Oasys (quincenal)</p>
        </div>
        <div className="border border-purple-100 rounded-2xl p-4 bg-purple-50/30">
          <h3 className="font-bold text-gray-900 mb-2">Lentes mensuales — caja de 6 unidades</h3>
          <p className="text-sm text-gray-700">Cada lente dura 30 días desde apertura. Una caja de 6 = <strong>3 pares = 6 meses</strong> por ojo. Para ambos ojos, 2 cajas = 12 meses (1 año completo).</p>
          <p className="text-sm font-bold text-purple-700 mt-1">Ejemplos: Biofinity · Air Optix HydraGlyde · BL ULTRA · Avaira Vitality</p>
        </div>
      </div>
    </section>
    <section id="cajas-por-año">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Cuántas cajas necesito al año?</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse">
        <thead><tr className="bg-gray-50"><th className="p-3 text-left border border-gray-100">Tipo</th><th className="p-3 text-center border border-gray-100">Cajas/año (1 ojo)</th><th className="p-3 text-center border border-gray-100">Cajas/año (2 ojos)</th><th className="p-3 text-right border border-gray-100">Gasto anual en RD$ (ambos ojos)</th></tr></thead>
        <tbody>
          {[
            ['Diarios (30u)', '12 cajas', '24 cajas', formatPrecio(precioDiario != null ? precioDiario * 24 : undefined) + ' (ACUVUE Moist)'],
            ['Quincenales (6u)', '4 cajas', '8 cajas', formatPrecio(precioOasys != null ? precioOasys * 8 : undefined) + ' (ACUVUE Oasys)'],
            ['Mensuales (6u)', '2 cajas', '4 cajas', formatPrecio((precioBiofinity ?? 0) * 4) + ' (Biofinity)'],
          ].map(([t,u1,u2,g], i) => (
            <tr key={i} className={i%2===0?'bg-white':'bg-gray-50'}>
              <td className="p-3 border border-gray-100 font-medium">{t}</td>
              <td className="p-3 border border-gray-100 text-center">{u1}</td>
              <td className="p-3 border border-gray-100 text-center">{u2}</td>
              <td className="p-3 border border-gray-100 text-right font-bold text-green-700">{g}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
      <p className="text-xs text-gray-400 mt-2">*Los diarios no necesitan solución. Los mensuales requieren solución; el gasto depende de la marca, el tamaño del envase y la frecuencia de uso.</p>
    </section>
      <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — Entrega 24-48h</h2>
        <div className="space-y-2">            <Link href="/producto/biofinity-lentes-contacto-mensuales-coopervision-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Biofinity 6u</p><p className="text-xs text-gray-500">⭐ Mensual — 2 cajas = 1 año ambos ojos</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">{formatPrecio(precioBiofinity)}</span></Link>
            <Link href="/producto/acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">ACUVUE Oasys 6u</p><p className="text-xs text-gray-500">Quincenal — 8 cajas/año ambos ojos</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">{formatPrecio(precioOasys)}</span></Link>
            <Link href="/producto/1-day-acuvue-moist-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">1-DAY ACUVUE Moist 30u</p><p className="text-xs text-gray-500">Diario — 24 cajas/año ambos ojos</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">{formatPrecio(precioDiario)}</span></Link></div>
        <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
      </section>
      <section id="faq"><h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2><div className="space-y-3">          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto dura una caja de lentes de contacto mensuales?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Una caja de 6 lentes mensuales dura 6 meses por ojo. Para ambos ojos necesitas 2 cajas, que te duran 1 año completo. Ejemplo: Biofinity cuesta {formatPrecio(precioBiofinity)} por caja. Para ambos ojos se estiman 4 cajas al año ({formatPrecio(precioBiofinity != null ? precioBiofinity * 4 : undefined)}), sin contar solución.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto dura una caja de ACUVUE Oasys?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">ACUVUE Oasys es quincenal. La caja trae 6 lentes; al usar un lente por ojo cada 14 días, una caja cubre aproximadamente 3 meses por ojo. Para ambos ojos se estiman 8 cajas al año. Precio vigente: {formatPrecio(precioOasys)} por caja.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuántas cajas de lentes diarios necesito al mes?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Para lentes diarios (30u), necesitas 1 caja por ojo por mes = 2 cajas mensuales para ambos ojos. Al año son 24 cajas. Los diarios no necesitan solución, lo que compensa parte del mayor costo por caja.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Los lentes mensuales duran realmente 30 días?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí, exactamente 30 días desde que abres el blister — no 30 días de uso, sino 30 días calendario. Si lo abres el 1 de julio, lo descartarás el 31 de julio sin importar cuántos días lo hayas usado. Usar los lentes más tiempo del indicado aumenta el riesgo de infección.</p></details></div></section>
      <div className="grid gap-2"><h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>            <Link href="/blog/cuanto-duran-lentes-contacto" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ ¿Cuánto duran los lentes de contacto?</p><p className="text-xs text-gray-500 mt-0.5">Cuándo cambiarlos aunque se vean bien</p></Link>
            <Link href="/blog/lentes-diarios-vs-mensuales" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Diarios vs mensuales — ¿cuál conviene?</p><p className="text-xs text-gray-500 mt-0.5">Comparativa completa de costos</p></Link>
            <Link href="/blog/cuanto-cuestan-lentes-contacto-rd" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Precios de todos los lentes en RD</p><p className="text-xs text-gray-500 mt-0.5">Guía de precios actualizada 2026</p></Link></div>
    </div>
    <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6"><p className="font-bold text-gray-900 text-sm">Verificado · Equipo ContactGo · Julio 2026</p></div>
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6 text-sm text-amber-900"><strong>Aviso médico:</strong> Ante molestias oculares consulta a tu especialista.</div>
    <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
      <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe en toda República Dominicana en 24-48h</h3>
      <p className="text-sm text-gray-500 mb-4">directo del fabricante · Pago seguro con AZUL/Banco Popular</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo →</Link>
        <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta</Link>
        <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
      </div>
    </div>
  </main><Footer /></>)
}
