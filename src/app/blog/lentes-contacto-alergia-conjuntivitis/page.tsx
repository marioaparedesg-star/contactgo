export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import PrecioVivo from '@/components/ui/PrecioVivo'
export const metadata: Metadata = {
  title: 'Lentes de contacto y alergia — ¿Se pueden usar? Guía 2026', description: 'Puedes usar lentes de contacto si tienes alergia o conjuntivitis? Cuándo pausarlos, qué lentes son mejores para alérgicos y cómo reducir los síntomas. Guía completa 2026.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-contacto-alergia-conjuntivitis' },
  openGraph: { type: 'article', title: 'Lentes de contacto y alergia — ¿Se pueden usar? Todo lo que debes saber', description: 'Puedes usar lentes de contacto si tienes alergia o conjuntivitis? Cuándo pausarlos, qué lentes son mejores para alérgicos y cómo reducir los síntomas. Guía completa 2026.', url: 'https://www.contactgo.net/blog/lentes-contacto-alergia-conjuntivitis', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/lentes-contacto-alergia-conjuntivitis.webp', width: 1200, height: 630, alt: 'Lentes de contacto y alergia — ¿Se pueden usar? Todo lo que debes saber' }] },
}
export default function Page() {
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"Lentes de contacto y alergia — ¿Se pueden usar? Todo lo que debes saber","description":"Puedes usar lentes de contacto si tienes alergia o conjuntivitis? Cuándo pausarlos, qué lentes son mejores para alérgicos y cómo reducir los síntomas. Guía completa 2026.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","url":"https://www.contactgo.net/blog/lentes-contacto-alergia-conjuntivitis","inLanguage":"es-DO"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'Puedo usar lentes de contacto si tengo conjuntivitis?',"acceptedAnswer":{"@type":"Answer","text":'Depende del tipo. Conjuntivitis alérgica leve: puedes usar lentes con cuidado, preferiblemente diarios. Conjuntivitis viral o bacteriana (con secreción): NO uses lentes bajo ninguna circunstancia hasta que te trate el médico y se resuelva completamente.'}},{"@type":"Question","name":'¿Qué lentes son mejores para personas con alergia ocular?',"acceptedAnswer":{"@type":"Answer","text":'Los lentes diarios son los ideales para personas con alergia: 1-DAY ACUVUE Moist, clariti 1 day y PRECISION1. Al descartar el lente cada día, eliminas la acumulación de alérgenos que se adhieren al material. Disponibles en ContactGo con entrega según el tipo de lente y su disponibilidad.'}},{"@type":"Question","name":'Tengo alergia y se me inflaman los ojos con los lentes — ¿qué hago?',"acceptedAnswer":{"@type":"Answer","text":'Primero, quítate los lentes. Aplica gotas lubricantes compatibles (Prolub Hyfresh). Si es un día de alta exposición a alérgenos, usa gafas ese día. Consulta a tu médico para antihistamínicos oculares. Si los síntomas son frecuentes, considera cambiar a lentes diarios.'}}]},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"Lentes de contacto y alergia — ¿Se pueden usar? To","item":"https://www.contactgo.net/blog/lentes-contacto-alergia-conjuntivitis"}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">Lentes de contacto y alergia — ¿Se puede</span></div>
    <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">🤧 Alergia · Salud ocular</span>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Lentes de contacto y alergia — ¿Se pueden usar? Todo lo que debes saber</h1>
    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
      <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
      <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Especialistas en salud visual · 8 min · Julio 2026</p></div>
    </div>
    <div className="space-y-8 text-gray-700 leading-relaxed">
      <p>La alergia ocular y la conjuntivitis alérgica son muy comunes en República Dominicana. Si usas lentes de contacto, la pregunta inevitable es: <strong>¿puedo seguir usándolos cuando tengo alergia?</strong> La respuesta depende del tipo y la severidad. Te explicamos todo.</p>
    <section id="tipos">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Tipos de conjuntivitis y lentes de contacto</h2>
      <div className="space-y-3">
        <div className="border border-amber-100 rounded-2xl p-4 bg-amber-50/30">
          <h3 className="font-bold text-gray-900 mb-1 text-sm">Conjuntivitis alérgica leve</h3>
          <p className="text-xs text-gray-600 mb-2">Picazón, ojos rojos, lagrimeo sin secreción. Causa: polvo, pelos de mascotas, clima.</p>
          <p className="text-xs font-semibold text-amber-700">→ Puedes usar lentes pero con precaución. Lentes diarios son preferibles.</p>
        </div>
        <div className="border border-orange-100 rounded-2xl p-4 bg-orange-50/30">
          <h3 className="font-bold text-gray-900 mb-1 text-sm">Conjuntivitis alérgica moderada/severa</h3>
          <p className="text-xs text-gray-600 mb-2">Picazón intensa, hinchazón, enrojecimiento marcado.</p>
          <p className="text-xs font-semibold text-orange-700">→ Pausa los lentes hasta que los síntomas mejoren. Consulta al médico para antihistamínico.</p>
        </div>
        <div className="border border-red-200 rounded-2xl p-4 bg-red-50">
          <h3 className="font-bold text-gray-900 mb-1 text-sm">Conjuntivitis viral o bacteriana</h3>
          <p className="text-xs text-gray-600 mb-2">Secreción (lagaña) amarilla/verdosa, ojo muy rojo, puede ser en un solo ojo.</p>
          <p className="text-xs font-semibold text-red-700">→ NO uses lentes bajo ninguna circunstancia. Requiere tratamiento médico con antibióticos o antivirales.</p>
        </div>
      </div>
    </section>
    <section id="mejores-para-alergicos">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Los mejores lentes para personas con alergia</h2>
      <p className="text-sm text-gray-700 mb-3">Para personas alérgicas, los lentes diarios son la mejor opción porque eliminan la acumulación de alérgenos en el lente:</p>
      <div className="space-y-2">
        {[
          { nombre: '1-DAY ACUVUE Moist 30u', desc: 'LACREON retiene humedad. Al descartar cada día, no hay acumulación de alérgenos.', precio: 'RD$3,500', slug: '1-day-acuvue-moist-lentes-contacto-diarios-dominicana' },
          { nombre: 'clariti 1 day 30u', desc: 'Silicona hidrogel diario. Sin conservantes, máxima higiene para ojos sensibles.', precio: 'RD$3,418', slug: 'clariti-1-day-lentes-contacto-diarios-dominicana' },
          { nombre: 'PRECISION1 30u', desc: 'Verofilcon A con tecnología SMARTSURFACE®, superficie de alto contenido de agua para comodidad diaria.', precio: 'RD$3,390', slug: 'precision1-lentes-contacto-diarios-dominicana' },
        ].map(l => (
          <a key={l.nombre} href={`/producto/${l.slug}`} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-amber-200 hover:bg-amber-50/20 transition-all group">
            <div><p className="text-sm font-bold text-gray-900 group-hover:text-amber-700">{l.nombre}</p><p className="text-xs text-gray-500">{l.desc}</p></div>
            <span className="font-black text-gray-900 text-sm shrink-0 ml-3">{l.precio}</span>
          </a>
        ))}
      </div>
    </section>
    <section id="consejos-alergicos">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Consejos para usar lentes con alergia en RD</h2>
      <ul className="space-y-2 text-sm">
        {['Usa lentes diarios en temporadas de alta alergia — descartas el alérgeno cada noche.',
          'Aplica gotas antihistamínicas prescritas ANTES de ponerte los lentes, no después.',
          'Evita frotarte los ojos — empeora la inflamación y puede mover el lente.',
          'Limpia los lentes mensuales con mayor frecuencia durante la temporada de alergia.',
          'Si los síntomas son severos, descansa de los lentes y usa gafas ese día.',
          'Consulta a tu médico para antihistamínicos orales si la alergia es recurrente.'].map((c,i) => <li key={i} className="flex items-start gap-2"><span className="text-amber-500">✓</span>{c}</li>)}
      </ul>
    </section>
      <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — Entrega 24-72h</h2>
        <div className="space-y-2">            <Link href="/producto/1-day-acuvue-moist-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">1-DAY ACUVUE MOIST 30u</p><p className="text-xs text-gray-500">⭐ Ideal para alérgicos — diario</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><PrecioVivo slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /></span></Link>
            <Link href="/producto/precision1-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">PRECISION1 30u</p><p className="text-xs text-gray-500">Verofilcon A · tecnología SMARTSURFACE®</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><PrecioVivo slug="precision1-lentes-contacto-diarios-dominicana" /></span></Link>
            <Link href="/catalogo" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Refresh Optive Advanced</p><p className="text-xs text-gray-500">Gotas compatibles con lentes</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">Ver precio en el catálogo</span></Link></div><Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
      </section>
      <section id="faq"><h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2><div className="space-y-3">          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">Puedo usar lentes de contacto si tengo conjuntivitis?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Depende del tipo. Conjuntivitis alérgica leve: puedes usar lentes con cuidado, preferiblemente diarios. Conjuntivitis viral o bacteriana (con secreción): NO uses lentes bajo ninguna circunstancia hasta que te trate el médico y se resuelva completamente.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué lentes son mejores para personas con alergia ocular?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Los lentes diarios son los ideales para personas con alergia: 1-DAY ACUVUE Moist, clariti 1 day y PRECISION1. Al descartar el lente cada día, eliminas la acumulación de alérgenos que se adhieren al material. Disponibles en ContactGo con entrega según el tipo de lente y su disponibilidad.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">Tengo alergia y se me inflaman los ojos con los lentes — ¿qué hago?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Primero, quítate los lentes. Aplica gotas lubricantes compatibles (Prolub Hyfresh). Si es un día de alta exposición a alérgenos, usa gafas ese día. Consulta a tu médico para antihistamínicos oculares. Si los síntomas son frecuentes, considera cambiar a lentes diarios.</p></details></div></section>
      <div className="grid gap-2"><h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>            <Link href="/blog/ojo-rojo-lentes-contacto-que-hacer" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Ojo rojo con lentes — qué hacer</p><p className="text-xs text-gray-500 mt-0.5">Guia de emergencia ocular</p></Link>
            <Link href="/blog/lentes-contacto-ojos-secos-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Mejores lentes para ojos sensibles</p><p className="text-xs text-gray-500 mt-0.5">Para usuarios con irritacion frecuente</p></Link>
            <Link href="/blog/lentes-diarios-vs-mensuales" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes diarios vs mensuales</p><p className="text-xs text-gray-500 mt-0.5">Por que los diarios son mejores para alergicos</p></Link></div>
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
