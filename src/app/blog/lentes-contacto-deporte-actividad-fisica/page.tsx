export const dynamic = 'force-dynamic'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogCatalogPrice from '@/components/blog/BlogCatalogPrice'
export const metadata: Metadata = {
  title: 'Lentes de contacto para deporte y actividad física — Guía 2026', description: 'Los mejores lentes de contacto para practicar deporte en República Dominicana. Gym, natación, running, fútbol. Qué tipos usar y cuáles evitar. Guía completa 2026.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-contacto-deporte-actividad-fisica' },
  openGraph: { type: 'article', title: 'Lentes de contacto para deporte y actividad física — Guía completa', description: 'Los mejores lentes de contacto para practicar deporte en República Dominicana. Gym, natación, running, fútbol. Qué tipos usar y cuáles evitar. Guía completa 2026.', url: 'https://www.contactgo.net/blog/lentes-contacto-deporte-actividad-fisica', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/lentes-contacto-deporte-actividad-fisica.webp', width: 1200, height: 630, alt: 'Lentes de contacto para deporte y actividad física — Guía completa' }] },
}
export default function Page() {
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"Lentes de contacto para deporte y actividad física — Guía completa","description":"Los mejores lentes de contacto para practicar deporte en República Dominicana. Gym, natación, running, fútbol. Qué tipos usar y cuáles evitar. Guía completa 2026.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-06-28","dateModified":"2026-06-28","url":"https://www.contactgo.net/blog/lentes-contacto-deporte-actividad-fisica","inLanguage":"es-DO"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'¿Puedo usar lentes de contacto para hacer deporte?',"acceptedAnswer":{"@type":"Answer","text":'Sí, los lentes de contacto son ideales para el deporte: no se mueven, no se caen, ofrecen campo visual completo y no hay riesgo de que las gafas se rompan. La única excepción es la natación, donde no se recomienda su uso por el riesgo de infección.'}},{"@type":"Question","name":'¿Qué lentes de contacto son mejores para el deporte?',"acceptedAnswer":{"@type":"Answer","text":'Para el deporte en general: ACUVUE Oasys, Air Optix HydraGlyde o Biofinity. Para deportes de alta intensidad con riesgo de pérdida del lente: lentes diarios (1-DAY ACUVUE Moist o clariti 1 day). Para natación: no usar lentes — usar gafas de natación graduadas.'}},{"@type":"Question","name":'¿Puedo nadar con lentes de contacto?',"acceptedAnswer":{"@type":"Answer","text":'No se recomienda. El agua de piscinas, playas y ríos puede contener microorganismos (Acanthamoeba, bacterias) que se adhieren al lente y pueden causar infecciones graves, incluyendo queratitis. Para nadar con corrección visual, usa gafas de natación graduadas.'}},{"@type":"Question","name":'¿Los lentes de contacto se caen al sudar?',"acceptedAnswer":{"@type":"Answer","text":'No, los lentes de contacto blandos no se caen por el sudor. Están en contacto directo con la córnea y se adhieren por la humedad natural del ojo. El sudor de la frente puede irritar los ojos si entra, pero no desplaza el lente.'}}]},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"Lentes de contacto para deporte y actividad física","item":"https://www.contactgo.net/blog/lentes-contacto-deporte-actividad-fisica"}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">Lentes de contacto para deporte y activi</span></div>
    <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">🏃 Deporte · Actividad física</span>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Lentes de contacto para deporte y actividad física — Guía completa</h1>
    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
      <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
      <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Equipo editorial · ⏱ 8 min · Junio 2026</p></div>
    </div>
    <div className="space-y-8 text-gray-700 leading-relaxed">
      <p>Los lentes de contacto son la mejor opción óptica para el deporte. Sin el riesgo de que las gafas se caigan, sin restricción del campo visual y con libertad total de movimiento. Pero no todos los lentes son iguales para la actividad física. Esta guía te explica qué tipo elegir según tu deporte en República Dominicana.</p>
        <section id="ventajas">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Por qué los lentes de contacto son superiores a las gafas para el deporte</h2>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {[['👁️','Campo visual completo','Sin el marco de las gafas limitando la visión periférica — crítico en deportes de equipo'],['🏃','Libertad de movimiento','No se mueven, no se caen, no se empañan con el sudor'],['🌧️','Clima y lluvia','No se mojan ni se empañan como las gafas'],['🥊','Menor riesgo de lesión','Sin cristales ni montura que puedan romperse y causar daño']].map(([e,t,d],i) => (
              <div key={i} className="border border-orange-100 rounded-xl p-3 bg-orange-50/30">
                <span className="text-xl">{e}</span>
                <p className="font-bold text-gray-900 text-sm mt-1">{t}</p>
                <p className="text-xs text-gray-600 mt-0.5">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="por-deporte">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Qué lente elegir según tu deporte</h2>
          <div className="space-y-3">
            {[
              { deporte: '🏋️ Gym y CrossFit', recom: 'Cualquier lente mensual de silicona hidrogel (Biofinity, Air Optix, ACUVUE Oasys). El sudor no les afecta.', tip: 'Cuidado al limpiarte el sudor — no toques los ojos con las manos sucias.' },
              { deporte: '🏊 Natación y aguas abiertas', recom: 'NO se recomienda usar lentes en piscinas o el mar. Usa gafas de natación graduadas.', tip: 'El agua puede contener microorganismos como Acanthamoeba que causan infecciones graves.' },
              { deporte: '⚽ Fútbol y deportes de equipo', recom: 'Lentes diarios — si el lente cae al suelo no lo reutilices.', tip: 'Los lentes diarios son ideales: si se te cae o te lo sacan accidentalmente, descartas y punto.' },
              { deporte: '🚴 Ciclismo y running al aire libre', recom: 'Lentes mensuales de silicona hidrogel con buena hidratación (Air Optix HydraGlyde). Considera gafas deportivas encima para proteger del viento.', tip: 'El viento reseca los ojos — lleva gotas lubricantes.' },
              { deporte: '🎾 Tenis y padel', recom: 'Cualquier lente mensual o quincenal. El ACUVUE Oasys es popular entre tenistas por su HYDRACLEAR Plus.', tip: 'Excelente para este deporte — sin riesgo de que las gafas se muevan al correr.' },
              { deporte: '🤿 Buceo', recom: 'No se usan lentes de contacto convencionales para buceo. Existen máscaras graduadas especiales.', tip: 'Consulta a un especialista en óptica náutica si practicas buceo habitualmente.' },
            ].map((d, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-4">
                <h3 className="font-bold text-gray-900 mb-1">{d.deporte}</h3>
                <p className="text-sm text-gray-700 mb-1.5">✅ {d.recom}</p>
                <p className="text-xs text-orange-600 bg-orange-50 rounded-lg px-2 py-1">💡 {d.tip}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="cuidado">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Cuidados esenciales para deportistas con lentes</h2>
          <ul className="space-y-2 text-sm">
            {['Lávate las manos antes de manipular los lentes después del deporte','Nunca uses agua del grifo del vestuario para limpiar los lentes','Si se te cae el lente durante el ejercicio, no lo reutilices — usa uno nuevo','Lleva siempre un par de lentes de repuesto en el bolso deportivo','Usa gotas lubricantes antes de la sesión si el ejercicio es de larga duración','Si practicas deportes de contacto, considera gafas protectoras sobre los lentes'].map((c,i) => <li key={i} className="flex items-start gap-2"><span className="text-orange-500 font-bold">✓</span>{c}</li>)}
          </ul>
        </section>
      <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — Entrega 24-48h</h2>
        <div className="space-y-2">            <Link href="/producto/acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">ACUVUE® Oasys® 6u</p><p className="text-xs text-gray-500">Quincenal · caja con 6 lentes</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><BlogCatalogPrice slug="acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" /></span></Link>
            <Link href="/producto/1-day-acuvue-moist-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">1-DAY ACUVUE® MOIST® 30u</p><p className="text-xs text-gray-500">Diario · caja con 30 lentes</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><BlogCatalogPrice slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /></span></Link>
            <Link href="/producto/clariti-1-day-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">clariti® 1 day 30u</p><p className="text-xs text-gray-500">Diario silicona hidrogel</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><BlogCatalogPrice slug="clariti-1-day-lentes-contacto-diarios-dominicana" /></span></Link></div>
        <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
      </section>
      <section id="faq"><h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2><div className="space-y-3">          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo usar lentes de contacto para hacer deporte?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí, los lentes de contacto son ideales para el deporte: no se mueven, no se caen, ofrecen campo visual completo y no hay riesgo de que las gafas se rompan. La única excepción es la natación, donde no se recomienda su uso por el riesgo de infección.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué lentes de contacto son mejores para el deporte?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Para el deporte en general: ACUVUE Oasys, Air Optix HydraGlyde o Biofinity. Para deportes de alta intensidad con riesgo de pérdida del lente: lentes diarios (1-DAY ACUVUE Moist o clariti 1 day). Para natación: no usar lentes — usar gafas de natación graduadas.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo nadar con lentes de contacto?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">No se recomienda. El agua de piscinas, playas y ríos puede contener microorganismos (Acanthamoeba, bacterias) que se adhieren al lente y pueden causar infecciones graves, incluyendo queratitis. Para nadar con corrección visual, usa gafas de natación graduadas.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Los lentes de contacto se caen al sudar?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">No, los lentes de contacto blandos no se caen por el sudor. Están en contacto directo con la córnea y se adhieren por la humedad natural del ojo. El sudor de la frente puede irritar los ojos si entra, pero no desplaza el lente.</p></details></div></section>
      <div className="grid gap-2"><h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>            <Link href="/blog/cuantas-horas-usar-lentes-contacto" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ ¿Cuántas horas al día puedo usar lentes?</p><p className="text-xs text-gray-500 mt-0.5">Límites de uso recomendados</p></Link>
            <Link href="/blog/lentes-contacto-ojos-secos-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes para ojos secos</p><p className="text-xs text-gray-500 mt-0.5">Para deportes al aire libre</p></Link>
            <Link href="/blog/como-usar-lentes-de-contacto-primera-vez" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Guía para principiantes</p><p className="text-xs text-gray-500 mt-0.5">Todo sobre cómo usar lentes</p></Link></div>
    </div>
    <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6"><p className="font-bold text-gray-900 text-sm">Verificado · Equipo ContactGo · Junio 2026</p></div>
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6 text-sm text-amber-900"><strong>⚠️ Aviso médico:</strong> Consulta a tu especialista ante cualquier duda sobre salud visual.</div>
    <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
      <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe en toda República Dominicana en 24-48h</h3>
      <p className="text-sm text-gray-500 mb-4">directo del fabricante · Pago seguro con AZUL</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo →</Link>
        <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta</Link>
        <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
      </div>
    </div>
  </main><Footer /></>)
}
