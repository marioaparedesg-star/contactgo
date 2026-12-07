export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import PrecioVivo from '@/components/ui/PrecioVivo'
export const metadata: Metadata = {
  title: 'Ojo rojo con lentes de contacto — Causas y qué hacer | 2026', description: 'Tienes el ojo rojo usando lentes de contacto? Causas principales, cuándo es urgente y qué hacer paso a paso. Guía médica de ContactGo para usuarios en República Dominicana.',
  alternates: { canonical: 'https://www.contactgo.net/blog/ojo-rojo-lentes-contacto-que-hacer' },
  openGraph: { type: 'article', title: 'Ojo rojo con lentes de contacto — Causas y qué hacer ahora', description: 'Tienes el ojo rojo usando lentes de contacto? Causas principales, cuándo es urgente y qué hacer paso a paso. Guía médica de ContactGo para usuarios en República Dominicana.', url: 'https://www.contactgo.net/blog/ojo-rojo-lentes-contacto-que-hacer', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/ojo-rojo-lentes-contacto-que-hacer.webp', width: 1200, height: 630, alt: 'Ojo rojo con lentes de contacto — Causas y qué hacer ahora' }] },
}
export default function Page() {
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"Ojo rojo con lentes de contacto — Causas y qué hacer ahora","description":"Tienes el ojo rojo usando lentes de contacto? Causas principales, cuándo es urgente y qué hacer paso a paso. Guía médica de ContactGo para usuarios en República Dominicana.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","url":"https://www.contactgo.net/blog/ojo-rojo-lentes-contacto-que-hacer","inLanguage":"es-DO"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'¿Qué hago si se me pone el ojo rojo usando lentes de contacto?',"acceptedAnswer":{"@type":"Answer","text":'Paso 1: retírate el lente inmediatamente. Paso 2: aplica gotas lubricantes. Paso 3: descansa el ojo 24h. Si el enrojecimiento mejora, fue irritación leve. Si hay dolor intenso, visión borrosa o secreción, ve al médico ese mismo día — puede ser una infección que requiere antibióticos.'}},{"@type":"Question","name":'¿El ojo rojo con lentes de contacto es peligroso?',"acceptedAnswer":{"@type":"Answer","text":'Depende de la causa. Ojo seco o irritación leve: no es peligroso, mejora al quitarse el lente. Queratitis o infección bacteriana: SÍ es urgente y puede causar daño permanente en la visión si no se trata a tiempo. La regla: si hay dolor + visión borrosa + ojo rojo, es urgente.'}},{"@type":"Question","name":'¿Puedo seguir usando mis lentes de contacto si tengo el ojo rojo?',"acceptedAnswer":{"@type":"Answer","text":'No. Nunca uses lentes de contacto con el ojo rojo. Si la causa es una infección o irritación, el lente empeora el problema y retrasa la recuperación. Descansa el ojo sin lente hasta que el enrojecimiento se resuelva completamente.'}},{"@type":"Question","name":'¿Qué gotas puedo usar para el ojo rojo con lentes de contacto?',"acceptedAnswer":{"@type":"Answer","text":'Para el alivio del ojo seco asociado al enrojecimiento: Refresh Optive Advanced o Refresh Tears (disponibles en ContactGo). Para el enrojecimiento en sí, NO uses gotas vasoconstrictoras. Si el ojo rojo persiste o hay dolor, consulta al médico.'}}]},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"Ojo rojo con lentes de contacto — Causas y qué hac","item":"https://www.contactgo.net/blog/ojo-rojo-lentes-contacto-que-hacer"}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">Ojo rojo con lentes de contacto — Causas</span></div>
    <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">🔴 Salud ocular · Urgencia</span>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Ojo rojo con lentes de contacto — Causas y qué hacer ahora</h1>
    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
      <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
      <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Especialistas en salud visual · 8 min · Julio 2026</p></div>
    </div>
    <div className="space-y-8 text-gray-700 leading-relaxed">
      <p>El ojo rojo con lentes de contacto es una señal que nunca debes ignorar. Puede ser algo leve y fácil de resolver, o puede indicar una infección que requiere atención médica urgente. Esta guía te ayuda a identificar qué está pasando y qué hacer.</p>
    <section id="causas">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Causas más comunes del ojo rojo con lentes</h2>
      <div className="space-y-3">
        {[
          { nivel: 'LEVE', color: 'green', causa: 'Ojo seco o irritación por poco parpadeo', señal: 'Enrojecimiento difuso, sin dolor, mejora al quitarse el lente', accion: 'Retírate el lente, aplica gotas lubricantes y descansa el ojo' },
          { nivel: 'MODERADO', color: 'amber', causa: 'Lente sucio o con depósitos acumulados', señal: 'Ojo rojo, sensación de arenilla, mejora al limpiar el lente', accion: 'Retírate el lente, límpalo bien con solución, si persiste usa uno nuevo' },
          { nivel: 'MODERADO', color: 'amber', causa: 'Lente al revés o mal colocado', señal: 'Incomodidad intensa inmediata al colocar el lente', accion: 'Retírate el lente, verifica la orientación y vuelve a colocarlo' },
          { nivel: 'ALTO', color: 'orange', causa: 'Conjuntivitis alérgica o viral', señal: 'Enrojecimiento de ambos ojos, picazón intensa, lagrimeo', accion: 'Retírate los lentes, NO los uses hasta que se resuelva, consulta al médico' },
          { nivel: 'URGENTE', color: 'red', causa: 'Infección bacteriana / queratitis', señal: 'Ojo rojo con dolor intenso, visión borrosa, sensibilidad a la luz, secreción', accion: 'RETÍRATE EL LENTE Y VE AL MÉDICO HOY — puede causar daño permanente' },
        ].map(item => (
          <div key={item.causa} className={`border rounded-2xl p-4 ${item.nivel==='URGENTE' ? 'border-red-300 bg-red-50' : item.nivel==='ALTO' ? 'border-orange-200 bg-orange-50/50' : item.nivel==='MODERADO' ? 'border-amber-200 bg-amber-50/30' : 'border-green-200 bg-green-50/30'}`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-black px-2 py-0.5 rounded-full ${item.nivel==='URGENTE' ? 'bg-red-600 text-white' : item.nivel==='ALTO' ? 'bg-orange-500 text-white' : item.nivel==='MODERADO' ? 'bg-amber-400 text-white' : 'bg-green-500 text-white'}`}>{item.nivel}</span>
              <p className="font-bold text-gray-900 text-sm">{item.causa}</p>
            </div>
            <p className="text-xs text-gray-600 mb-1"><strong>Señales:</strong> {item.señal}</p>
            <p className="text-xs font-semibold text-gray-800">→ {item.accion}</p>
          </div>
        ))}
      </div>
    </section>
    <section id="pasos">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Qué hacer paso a paso cuando tienes el ojo rojo</h2>
      <ol className="space-y-2 text-sm list-decimal list-inside">
        {['QUÍTATE EL LENTE INMEDIATAMENTE — siempre es el primer paso.',
          'Lávate las manos antes de tocar el ojo.',
          'Aplica gotas lubricantes (Refresh Tears o Refresh Optive) para hidratar el ojo.',
          'Descansa el ojo sin lente al menos 24 horas.',
          'Si hay dolor, visión borrosa o secreción: ve al médico ese mismo día.',
          'NO uses el mismo lente si el ojo estaba rojo — usa uno nuevo.',
          'Si el enrojecimiento mejora en 1-2 horas sin lente, probablemente fue ojo seco o irritación leve.'].map((paso, i) => <li key={i} className="py-1 border-b border-gray-50">{paso}</li>)}
      </ol>
    </section>
    <section id="prevencion">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Cómo prevenir el ojo rojo</h2>
      <ul className="space-y-2 text-sm">
        {['Nunca duermas con los lentes puestos',
          'Cambia los lentes cuando corresponde — no los uses más días de los indicados',
          'Lávate las manos siempre antes de manipular los lentes',
          'Usa gotas lubricantes durante el día si trabajas con pantallas',
          'Nunca uses agua del grifo para limpiar los lentes',
          'Si tienes alergia estacional, considera pausar los lentes en esa temporada'].map((c,i) => <li key={i} className="flex items-start gap-2"><span className="text-red-400">✓</span>{c}</li>)}
      </ul>
    </section>
      <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — Entrega 24-72h</h2>
        <div className="space-y-2">            <Link href="/catalogo" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Refresh Optive Advanced</p><p className="text-xs text-gray-500">Para ojo seco con lentes — triple acción</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">Ver precio en el catálogo</span></Link>
            <Link href="/catalogo" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Refresh Tears</p><p className="text-xs text-gray-500">Gotas lubricantes rápidas</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">RD$800</span></Link>
            <Link href="/producto/air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Air Optix HydraGlyde 6u</p><p className="text-xs text-gray-500">Lente que reduce el ojo seco</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><PrecioVivo slug="air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" /></span></Link></div><Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
      </section>
      <section id="faq"><h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2><div className="space-y-3">          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué hago si se me pone el ojo rojo usando lentes de contacto?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Paso 1: retírate el lente inmediatamente. Paso 2: aplica gotas lubricantes. Paso 3: descansa el ojo 24h. Si el enrojecimiento mejora, fue irritación leve. Si hay dolor intenso, visión borrosa o secreción, ve al médico ese mismo día — puede ser una infección que requiere antibióticos.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿El ojo rojo con lentes de contacto es peligroso?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Depende de la causa. Ojo seco o irritación leve: no es peligroso, mejora al quitarse el lente. Queratitis o infección bacteriana: SÍ es urgente y puede causar daño permanente en la visión si no se trata a tiempo. La regla: si hay dolor + visión borrosa + ojo rojo, es urgente.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo seguir usando mis lentes de contacto si tengo el ojo rojo?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">No. Nunca uses lentes de contacto con el ojo rojo. Si la causa es una infección o irritación, el lente empeora el problema y retrasa la recuperación. Descansa el ojo sin lente hasta que el enrojecimiento se resuelva completamente.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué gotas puedo usar para el ojo rojo con lentes de contacto?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Para el alivio del ojo seco asociado al enrojecimiento: Refresh Optive Advanced o Refresh Tears (disponibles en ContactGo). Para el enrojecimiento en sí, NO uses gotas vasoconstrictoras. Si el ojo rojo persiste o hay dolor, consulta al médico.</p></details></div></section>
      <div className="grid gap-2"><h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>            <Link href="/blog/dormir-con-lentes-de-contacto-riesgos" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Riesgos de dormir con lentes</p><p className="text-xs text-gray-500 mt-0.5">La causa principal de infecciones</p></Link>
            <Link href="/blog/lentes-contacto-alergia-conjuntivitis" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes de contacto y alergia</p><p className="text-xs text-gray-500 mt-0.5">Conjuntivitis y lentes — guía completa</p></Link>
            <Link href="/blog/gotas-para-ojos-secos-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Mejores gotas para ojos secos en RD</p><p className="text-xs text-gray-500 mt-0.5">Comparativa de gotas lubricantes</p></Link></div>
    </div>
    <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6"><p className="font-bold text-gray-900 text-sm">Verificado · Equipo ContactGo · Julio 2026</p></div>
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6 text-sm text-amber-900"><strong>Aviso médico:</strong> Ante molestias oculares consulta siempre a tu especialista.</div>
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
