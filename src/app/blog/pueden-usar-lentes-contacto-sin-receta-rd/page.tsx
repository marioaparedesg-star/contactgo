export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPreciosActuales, formatPrecio } from '@/lib/precios-blog'
export const metadata: Metadata = {
  title: '¿Se pueden comprar lentes de contacto sin receta en RD? — 2026', description: 'Todo sobre la compra de lentes de contacto sin receta en República Dominicana. Cuáles necesitan prescripción, cuáles no, y cómo comprar de forma segura y legal.',
  alternates: { canonical: 'https://www.contactgo.net/blog/pueden-usar-lentes-contacto-sin-receta-rd' },
  openGraph: { type: 'article', title: '¿Se pueden comprar lentes de contacto sin receta en República Dominicana?', description: 'Todo sobre la compra de lentes de contacto sin receta en República Dominicana. Cuáles necesitan prescripción, cuáles no, y cómo comprar de forma segura y legal.', url: 'https://www.contactgo.net/blog/pueden-usar-lentes-contacto-sin-receta-rd', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/pueden-usar-lentes-contacto-sin-receta-rd.webp', width: 1200, height: 630, alt: '¿Se pueden comprar lentes de contacto sin receta en República Dominicana?' }] },
}
export default async function Page() {
  const precios = await getPreciosActuales([
    'air-optix-colors-lentes-contacto-color-dominicana',
    'acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana',
  ])
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"¿Se pueden comprar lentes de contacto sin receta en República Dominicana?","description":"Todo sobre la compra de lentes de contacto sin receta en República Dominicana. Cuáles necesitan prescripción, cuáles no, y cómo comprar de forma segura y legal.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","url":"https://www.contactgo.net/blog/pueden-usar-lentes-contacto-sin-receta-rd","inLanguage":"es-DO"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'¿Necesito receta médica para comprar lentes de contacto en RD?',"acceptedAnswer":{"@type":"Answer","text":'Para lentes graduados (SPH distinto de cero o con CYL/ADD) se recomienda tener prescripción. Para lentes de color sin graduación (plano) no se requiere. En ContactGo pedimos tu graduación para asegurarnos de enviarte el lente correcto y proteger tu salud visual.'}},{"@type":"Question","name":'¿Puedo comprar lentes de contacto sin ir a una óptica en RD?',"acceptedAnswer":{"@type":"Answer","text":'Sí. En ContactGo puedes comprar 100% online sin visitar ninguna óptica. Si ya tienes tu graduación, haces el pedido en la web o por WhatsApp, pagas con tarjeta a través de AZUL, y recibes en según el tipo de lente, disponibilidad y destino.'}},{"@type":"Question","name":'¿Qué necesito para comprar Air Optix COLORS sin graduación?',"acceptedAnswer":{"@type":"Answer","text":'Solo seleccionar el color deseado y hacer el pedido. Air Optix COLORS plano es una presentación de color sin graduación y no requieren prescripción médica. Disponibles en ContactGo con entrega al siguiente día laborable para Air Optix COLORS, sujeto a disponibilidad.'}},{"@type":"Question","name":'¿Puedo usar mi graduación de las gafas para comprar lentes de contacto?',"acceptedAnswer":{"@type":"Answer","text":'Sirve de referencia pero puede variar ligeramente. La prescripción de lentes de contacto incluye parámetros adicionales (BC, DIA). En la mayoría de los casos los valores de SPH son los mismos, pero para tóricos y multifocales puede haber diferencias. Consulta con tu optometrista si tienes dudas.'}}]},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"¿Se pueden comprar lentes de contacto sin receta e","item":"https://www.contactgo.net/blog/pueden-usar-lentes-contacto-sin-receta-rd"}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">¿Se pueden comprar lentes de contacto si</span></div>
    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">📋 Compra · Legal</span>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">¿Se pueden comprar lentes de contacto sin receta en República Dominicana?</h1>
    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
      <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
      <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Especialistas en salud visual · 7 min · Julio 2026</p></div>
    </div>
    <div className="space-y-8 text-gray-700 leading-relaxed">
      <p>Una de las preguntas más frecuentes: <strong>¿necesito receta para comprar lentes de contacto en RD?</strong> La respuesta corta es: depende del tipo de lente. Te explicamos todo.</p>
    <section id="regla">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">La regla general</h2>
      <div className="grid gap-3">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <p className="font-bold text-green-800 mb-1">✅ Sin receta — Lentes de color SIN graduación (plano/0.00)</p>
          <p className="text-sm text-green-700">Air Optix COLORS plano no requieren prescripción. Son cosméticos.</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="font-bold text-amber-800 mb-1">⚠️ Con receta — Todos los lentes graduados</p>
          <p className="text-sm text-amber-700">Cualquier lente con SPH distinto de 0.00, o con CYL/ADD, requiere prescripción óptica válida. Esto incluye esféricos, tóricos y multifocales.</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-gray-600">En ContactGo pedimos tu graduación al realizar el pedido para asegurarnos de enviarte el lente correcto. No es un requisito legal formal en RD para compra online, pero es una práctica responsable que protege tu salud visual.</p>
    </section>
    <section id="por-que">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Por qué es importante tener receta aunque no sea obligatorio?</h2>
      <ul className="space-y-2 text-sm">
        {[
          'Un lente con graduación incorrecta puede causar dolor de cabeza, fatiga visual y a largo plazo dañar tu visión.',
          'La receta incluye parámetros como BC (radio de curvatura) y DIA que determinan si el lente encaja bien en tu córnea.',
          'Para lentes tóricos (astigmatismo), la graduación incorrecta puede causar visión borrosa y malestar.',
          'Un optometrista revisará la salud de tu ojo más allá de solo la graduación.',
        ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-blue-500">→</span>{item}</li>)}
      </ul>
    </section>
    <section id="como-comprar">
      <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Cómo comprar en ContactGo con o sin receta física</h2>
      <div className="space-y-3 text-sm">
        <div className="p-4 border border-gray-100 rounded-xl"><p className="font-bold mb-1">Si tienes receta impresa o digital</p><p className="text-gray-600">Ingresa los valores en nuestra calculadora de receta o al hacer el pedido. También puedes enviarnos foto por WhatsApp.</p></div>
        <div className="p-4 border border-gray-100 rounded-xl"><p className="font-bold mb-1">Si sabes tu graduación de memoria</p><p className="text-gray-600">Con el SPH (y CYL/AXIS si tienes astigmatismo) es suficiente para hacer tu pedido. Puedes ver los valores en la caja de tus lentes actuales.</p></div>
        <div className="p-4 border border-gray-100 rounded-xl"><p className="font-bold mb-1">Si no sabes tu graduación</p><p className="text-gray-600">Visita un optometrista o óptica local para que te realicen un examen visual. Luego regresa a ContactGo para hacer tu pedido con entrega en según el tipo de lente y destino.</p></div>
      </div>
    </section>
      <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — Entrega según el tipo de lente y el destino</h2>
        <div className="space-y-2">            <Link href="/producto/air-optix-colors-lentes-contacto-color-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Air Optix COLORS — sin graduación</p><p className="text-xs text-gray-500">Color plano — sin receta</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">{formatPrecio(precios['air-optix-colors-lentes-contacto-color-dominicana'])}</span></Link>
            <Link href="/producto/acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">ACUVUE Oasys 6u</p><p className="text-xs text-gray-500">Graduado — requiere SPH</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3">{formatPrecio(precios['acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana'])}</span></Link></div>
        <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
      </section>
      <section id="faq"><h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2><div className="space-y-3">          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Necesito receta médica para comprar lentes de contacto en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Para lentes graduados (SPH distinto de cero o con CYL/ADD) se recomienda tener prescripción. Para lentes de color sin graduación (plano) no se requiere. En ContactGo pedimos tu graduación para asegurarnos de enviarte el lente correcto y proteger tu salud visual.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo comprar lentes de contacto sin ir a una óptica en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí. En ContactGo puedes comprar 100% online sin visitar ninguna óptica. Si ya tienes tu graduación, haces el pedido en la web o por WhatsApp, pagas con tarjeta a través de AZUL, y recibes en según el tipo de lente, disponibilidad y destino.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué necesito para comprar lentes de contacto de color sin graduación?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Solo seleccionar el color deseado y hacer el pedido. Los lentes de color plano (Air Optix COLORS plano, Air Optix COLORS) son cosméticos y no requieren prescripción médica. Disponibles en ContactGo con entrega en según el tipo de lente y destino.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo usar mi graduación de las gafas para comprar lentes de contacto?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sirve de referencia pero puede variar ligeramente. La prescripción de lentes de contacto incluye parámetros adicionales (BC, DIA). En la mayoría de los casos los valores de SPH son los mismos, pero para tóricos y multifocales puede haber diferencias. Consulta con tu optometrista si tienes dudas.</p></details></div></section>
      <div className="grid gap-2"><h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>            <Link href="/blog/como-leer-receta-optica-rd" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo leer tu receta óptica</p><p className="text-xs text-gray-500 mt-0.5">SPH, CYL, AXIS — qué significa todo</p></Link>
            <Link href="/blog/comprar-lentes-contacto-online-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo comprar lentes online en RD</p><p className="text-xs text-gray-500 mt-0.5">Guía completa de compra segura</p></Link>
            <Link href="/receta" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Calculadora de receta gratuita</p><p className="text-xs text-gray-500 mt-0.5">Encuentra tu lente en segundos</p></Link></div>
    </div>
    <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6"><p className="font-bold text-gray-900 text-sm">Verificado por el Equipo ContactGo · Julio 2026</p></div>
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6 text-sm text-amber-900"><strong>Aviso:</strong> Este artículo es informativo. Ante molestias oculares, consulta a tu especialista.</div>
    <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
      <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe en toda República Dominicana en según el tipo de lente y destino</h3>
      <p className="text-sm text-gray-500 mb-4">a través de canales de distribución autorizados · Canales de distribución autorizados · Pago seguro con AZUL/Banco Popular</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo →</Link>
        <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta</Link>
        <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
      </div>
    </div>
  </main><Footer /></>)
}
