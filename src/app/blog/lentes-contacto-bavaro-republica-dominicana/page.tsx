export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import PrecioVivo from '@/components/ui/PrecioVivo'
export const metadata: Metadata = {
  title: 'Lentes de contacto en Bavaro — Entrega domicilio | ContactGo', description: 'Lentes de contacto con entrega en Bavaro en 24-72h. ACUVUE, Biofinity, Air Optix certificados. Pago con tarjeta AZUL.',
  alternates: { canonical: 'https://www.contactgo.net/blog/lentes-contacto-bavaro-republica-dominicana' },
  openGraph: { type: 'article', title: 'Lentes de contacto en Bavaro — Entrega a domicilio 24-72h', description: 'Lentes de contacto con entrega en Bavaro en 24-72h. ACUVUE, Biofinity, Air Optix certificados. Pago con tarjeta AZUL.', url: 'https://www.contactgo.net/blog/lentes-contacto-bavaro-republica-dominicana', siteName: 'ContactGo', locale: 'es-DO', images: [{ url: 'https://www.contactgo.net/blog/lentes-contacto-bavaro-republica-dominicana.webp', width: 1200, height: 630, alt: 'Lentes de contacto en Bavaro — Entrega a domicilio 24-72h' }] },
}
export default function Page() {
  return (<><Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
      {"@context":"https://schema.org","@type":"Article","headline":"Lentes de contacto en Bavaro — Entrega a domicilio 24-72h","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","url":"https://www.contactgo.net/blog/lentes-contacto-bavaro-republica-dominicana"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'Entregan lentes de contacto en Bavaro?',"acceptedAnswer":{"@type":"Answer","text":'Si. ContactGo entrega lentes ACUVUE, Biofinity y Air Optix certificados en Bavaro y alrededores según el tipo de lente y su disponibilidad. Pago seguro con tarjeta AZUL/Banco Popular.'}},{"@type":"Question","name":'En cuanto tiempo llegan los lentes a Bavaro?',"acceptedAnswer":{"@type":"Answer","text":'Los pedidos realizados antes de las 3pm generalmente se entregan según el tipo de lente y su disponibilidad en Bavaro. Para mayor rapidez, escribe por WhatsApp.'}},{"@type":"Question","name":'Aceptan tarjetas de credito internacionales?',"acceptedAnswer":{"@type":"Answer","text":'Si. Aceptamos Visa y Mastercard a traves de AZUL/Banco Popular. Tarjetas nacionales e internacionales.'}}]},
      {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"Lentes de contacto en Bavaro — Entrega a domicilio","item":"https://www.contactgo.net/blog/lentes-contacto-bavaro-republica-dominicana"}]}
    ]) }} />
    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">Lentes de contacto en Bavaro — Entrega a</span></div>
    <span className="text-xs font-semibold text-[#002455] bg-[#EEF2F8] px-2 py-0.5 rounded-full"> Entrega · Bavaro</span>
    <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Lentes de contacto en Bavaro — Entrega a domicilio 24-72h</h1>
    <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
      <div className="w-10 h-10 rounded-full bg-[#01B2B7] flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
      <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Especialistas en salud visual · 5 min · Julio 2026</p></div>
    </div>
    <div className="space-y-8 text-gray-700 leading-relaxed">
      <p>ContactGo entrega lentes de contacto certificados directamente en tu hotel, residencia o negocio en Bavaro según el tipo de lente y su disponibilidad. ACUVUE, Biofinity, Air Optix — directo del fabricante y sellados de fabrica.</p>
      <section id="entrega">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Zonas de entrega</h2>
        <div className="bg-[#EEF2F8] border border-[#D8E1EE] rounded-2xl p-4">
          <p className="font-bold text-gray-900 mb-2">Bavaro</p>
          <p className="text-sm text-gray-600">Punta Cana, El Cortecito, Arena Gorda, Los Corales</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="bg-[#002455] text-white text-xs font-bold px-3 py-1 rounded-full">24-72h de entrega</span>
            <span className="bg-[#D8E1EE] text-[#002455] text-xs font-bold px-3 py-1 rounded-full">directo del fabricante</span>
          </div>
        </div>
      </section>
      <section id="como-pedir">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Como pedir</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl"><div className="w-7 h-7 bg-[#002455] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">1</div><p className="text-sm text-gray-700">Elige tu lente en el catalogo</p></div>
          <div className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl"><div className="w-7 h-7 bg-[#002455] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">2</div><p className="text-sm text-gray-700">Ingresa tu graduacion (SPH)</p></div>
          <div className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl"><div className="w-7 h-7 bg-[#002455] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">3</div><p className="text-sm text-gray-700">Paga con tarjeta a traves de AZUL</p></div>
          <div className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl"><div className="w-7 h-7 bg-[#002455] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">4</div><p className="text-sm text-gray-700">Recibe en Bavaro según el tipo de lente y su disponibilidad</p></div>
        </div>
        <div className="mt-4 bg-[#EEF2F8] border border-[#D8E1EE] rounded-xl p-4">
          <p className="font-bold text-[#002455] text-sm mb-2">Lo mas rapido: WhatsApp</p>
          <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#20ba58] transition-colors">Pedir por WhatsApp →</a>
        </div>
      </section>
      <section id="faq">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
        <div className="space-y-3">
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">Entregan lentes de contacto en Bavaro?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Si. ContactGo entrega lentes ACUVUE, Biofinity y Air Optix certificados en Bavaro y alrededores según el tipo de lente y su disponibilidad. Pago seguro con tarjeta AZUL/Banco Popular.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">En cuanto tiempo llegan los lentes a Bavaro?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Los pedidos realizados antes de las 3pm generalmente se entregan según el tipo de lente y su disponibilidad en Bavaro. Para mayor rapidez, escribe por WhatsApp.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">Aceptan tarjetas de credito internacionales?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Si. Aceptamos Visa y Mastercard a traves de AZUL/Banco Popular. Tarjetas nacionales e internacionales.</p></details>
        </div>
      </section>
      <div className="grid gap-2">
        <h3 className="font-bold text-gray-900 text-lg">Articulos relacionados</h3>
        <Link href="/blog/lentes-contacto-toda-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all"><p className="text-sm font-semibold text-primary-600">→ Entrega en toda la Republica Dominicana</p><p className="text-xs text-gray-500 mt-0.5">Guia completa de envios</p></Link>
        <Link href="/blog/comprar-lentes-contacto-online-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all"><p className="text-sm font-semibold text-primary-600">→ Comprar lentes online en RD</p><p className="text-xs text-gray-500 mt-0.5">Guia de compra segura</p></Link>
      </div>
      <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo — 24-72h</h2>
        <div className="space-y-2">
          <Link href="/producto/acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">ACUVUE Oasys 6u</p><p className="text-xs text-gray-500">El mas popular</p></div><span className="font-black text-gray-900 text-sm"><PrecioVivo slug="acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" /></span></Link>
          <Link href="/producto/biofinity-lentes-contacto-mensuales-coopervision-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Biofinity 6u</p><p className="text-xs text-gray-500">Mensual · CooperVision</p></div><span className="font-black text-gray-900 text-sm"><PrecioVivo slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" /></span></Link>
          <Link href="/producto/air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-[#E6FBFB]/40 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Air Optix HydraGlyde 6u</p><p className="text-xs text-gray-500">Mensual · Alcon</p></div><span className="font-black text-gray-900 text-sm"><PrecioVivo slug="air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" /></span></Link>
        </div>
        <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catalogo completo →</Link>
      </section>
    </div>
    <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
      <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe en Bavaro en 24-72h</h3>
      <p className="text-sm text-gray-500 mb-4">directo del fabricante · Sellados de fabrica · Pago seguro con AZUL</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-[#01B2B7] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#018E92] transition-colors text-sm">Ver catalogo →</Link>
        <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-[#E6FBFB] transition-colors text-sm">Calcular mi receta</Link>
        <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Pedir por WhatsApp</a>
      </div>
    </div>
  </main><Footer /></>)
}
