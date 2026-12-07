export const revalidate = 86400
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import type { Metadata } from 'next'
import Link from 'next/link'
import PrecioVivo from '@/components/ui/PrecioVivo'
export const metadata: Metadata = {
  title: 'Forgot Contact Lenses in Punta Cana? Same-Day Delivery | ContactGo', description: 'Forgot your contact lenses in Punta Cana? ContactGo delivers ACUVUE, Biofinity, Air Optix to your hotel in Punta Cana, Bávaro and Cap Cana in 24 hours. Order now.',
  alternates: { canonical: 'https://www.contactgo.net/blog/forgot-contact-lenses-punta-cana' },
  openGraph: { type: 'article', title: 'Forgot Your Contact Lenses in Punta Cana? We Deliver to Your Hotel', description: 'Forgot your contact lenses in Punta Cana? ContactGo delivers ACUVUE, Biofinity, Air Optix to your hotel in Punta Cana, Bávaro and Cap Cana in 24 hours. Order now.', url: 'https://www.contactgo.net/blog/forgot-contact-lenses-punta-cana', siteName: 'ContactGo', locale: 'es_DO', images: [{ url: 'https://www.contactgo.net/blog/forgot-contact-lenses-punta-cana.webp', width: 1200, height: 630, alt: 'Forgot Your Contact Lenses in Punta Cana? We Deliver to Your Hotel' }] },
}
export default function Page() {
  return (
    <>
      <Navbar /><main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          {"@context":"https://schema.org","@type":"Article","headline":"Forgot Your Contact Lenses in Punta Cana? We Deliver to Your Hotel","description":"Forgot your contact lenses in Punta Cana? ContactGo delivers ACUVUE, Biofinity, Air Optix to your hotel in Punta Cana, Bávaro and Cap Cana in 24 hours. Order now.","author":{"@type":"Organization","name":"Equipo ContactGo"},"publisher":{"@type":"Organization","name":"ContactGo","url":"https://www.contactgo.net","logo":{"@type":"ImageObject","url":"https://www.contactgo.net/logo.png"}},"datePublished":"2026-06-28","dateModified":"2026-06-28","url":"https://www.contactgo.net/blog/forgot-contact-lenses-punta-cana","inLanguage":"es-DO"},
          {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":'Can I get contact lenses delivered to my hotel in Punta Cana?',"acceptedAnswer":{"@type":"Answer","text":"Yes. ContactGo delivers contact lenses to hotels in Punta Cana, Bávaro, Cap Cana and the entire La Altagracia province in 24-72 hours for spherical lenses. We coordinate with you to deliver to your hotel's front desk."}},{"@type":"Question","name":'How fast can I get emergency contact lenses in Punta Cana?',"acceptedAnswer":{"@type":"Answer","text":'Orders received on weekends or outside operating hours begin processing on the next business day. For the fastest service, WhatsApp us directly so we can coordinate immediate dispatch.'}},{"@type":"Question","name":"I don&#39;t have my prescription with me. Can I still order?","acceptedAnswer":{"@type":"Answer","text":"Yes! WhatsApp us and we&#39;ll help you find the right lenses. If you have your lens box or packaging, the prescription is printed on it. You can also check your prescription from your eye doctor at home."}},{"@type":"Question","name":'How much does delivery cost to Punta Cana?',"acceptedAnswer":{"@type":"Answer","text":'Delivery cost is calculated at checkout based on your location. For orders above RD$8,000 (approx. USD$140), delivery is free. WhatsApp us for an exact quote to your hotel.'}}]},
          {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":"https://www.contactgo.net"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://www.contactgo.net/blog"},{"@type":"ListItem","position":3,"name":"Forgot Your Contact Lenses in Punta Cana? We Deliv","item":"https://www.contactgo.net/blog/forgot-contact-lenses-punta-cana"}]}
        ]) }} />
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span><Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span><span className="text-gray-600 truncate">Forgot Your Contact Lenses in Punta Cana</span>
        </div>
        <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">🚨 Emergency · Tourists</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Forgot Your Contact Lenses in Punta Cana? We Deliver to Your Hotel</h1>
        <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">CG</span></div>
          <div><p className="text-sm font-bold text-gray-900">Equipo ContactGo</p><p className="text-xs text-gray-500">Especialistas en salud visual · ⏱ 6 min · Junio 2026</p></div>
        </div>
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>It happens to everyone — you packed everything for your vacation in Punta Cana and forgot your contact lenses. <strong>Don&apos;t worry</strong>. ContactGo delivers original contact lenses directly to your hotel in Punta Cana, Bávaro, Cap Cana and the entire La Altagracia province in <strong>24-72 hours for spherical lenses</strong>.</p>
        <section id="how-to-order">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">How to order contact lenses delivered to your hotel in Punta Cana</h2>
          <div className="space-y-3">
            {[
              { step: '1', title: 'Have your prescription handy', desc: 'You need your SPH value. Check your lens box or prescription card. If you don&#39;t have it, use our free prescription calculator — or contact us on WhatsApp and we&#39;ll help.' },
              { step: '2', title: 'Order online or via WhatsApp', desc: 'Browse our catalog and place your order online. Or simply WhatsApp us with your lens brand, prescription and hotel address — we&#39;ll take care of the rest.' },
              { step: '3', title: 'Pay with your credit card', desc: 'We accept Visa and Mastercard. International cards are welcome. Secure payment through AZUL/Banco Popular.' },
              { step: '4', title: 'Receive at your hotel', desc: 'We deliver to your hotel front desk or room. Punta Cana area: 24-72 hours for spherical lenses. We coordinate with you to ensure delivery.' },
            ].map(s => (
              <div key={s.step} className="flex items-start gap-3 p-4 bg-red-50 rounded-xl border border-red-100">
                <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-black shrink-0">{s.step}</div>
                <div><p className="font-bold text-gray-900 text-sm">{s.title}</p><p className="text-xs text-gray-600 mt-0.5">{s.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-bold text-green-800 text-sm mb-2">📱 Fastest option: WhatsApp</p>
            <p className="text-green-700 text-sm mb-3">Message us directly with your prescription and hotel name. We respond immediately and coordinate delivery.</p>
            <a href="https://wa.me/18096942268?text=Hello%2C%20I%20forgot%20my%20contact%20lenses%20in%20Punta%20Cana.%20Can%20you%20deliver%20to%20my%20hotel%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#20ba58] transition-colors">
              WhatsApp us now →
            </a>
          </div>
        </section>
        <section id="areas">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Delivery areas in and around Punta Cana</h2>
          <div className="grid grid-cols-2 gap-2">
            {['Punta Cana','Bávaro','Cap Cana','Arena Gorda','Macao','El Cortecito','Uvero Alto','Bayahibe','La Romana','Higüey','San Pedro de Macorís','All other areas'].map((area, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl text-sm"><span className="text-green-500">✓</span>{area}</div>
            ))}
          </div>
        </section>
          <section id="productos"><h2 className="font-display text-xl font-bold text-gray-900 mb-4">Disponibles en ContactGo</h2>
            <div className="space-y-2">
            <Link href="/producto/acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">ACUVUE® Oasys® 6u</p><p className="text-xs text-gray-500">Most popular worldwide · J&J original</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><PrecioVivo slug="acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" /></span></Link>
            <Link href="/producto/1-day-acuvue-moist-lentes-contacto-diarios-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">1-DAY ACUVUE® MOIST® 30u</p><p className="text-xs text-gray-500">Daily · Most hygienic</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><PrecioVivo slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /></span></Link>
            <Link href="/producto/air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all group"><div><p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600">Air Optix® HydraGlyde® 6u</p><p className="text-xs text-gray-500">Monthly · Alcon original</p></div><span className="font-black text-gray-900 text-sm shrink-0 ml-3"><PrecioVivo slug="air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" /></span></Link>
            </div><Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver catálogo completo →</Link>
          </section>
          <section id="faq"><h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
            <div className="space-y-3">          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">Can I get contact lenses delivered to my hotel in Punta Cana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Yes. ContactGo delivers contact lenses to hotels in Punta Cana, Bávaro, Cap Cana and the entire La Altagracia province in 24-72 hours for spherical lenses. We coordinate with you to deliver to your hotel&apos;s front desk.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">How fast can I get emergency contact lenses in Punta Cana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Orders placed before 3pm are typically delivered the next business day. For the fastest service, WhatsApp us directly so we can coordinate immediate dispatch.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">I don&#39;t have my prescription with me. Can I still order?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Yes! WhatsApp us and we&#39;ll help you find the right lenses. If you have your lens box or packaging, the prescription is printed on it. You can also check your prescription from your eye doctor at home.</p></details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"><summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">How much does delivery cost to Punta Cana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg></summary><p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Delivery cost is calculated at checkout based on your location. For orders above RD$8,000 (approx. USD$140), delivery is free. WhatsApp us for an exact quote to your hotel.</p></details></div>
          </section>
          <div className="grid gap-2"><h3 className="font-bold text-gray-900 text-lg">Artículos relacionados</h3>            <Link href="/blog/contact-lenses-dominican-republic" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Contact Lenses in Dominican Republic</p><p className="text-xs text-gray-500 mt-0.5">Complete guide for tourists</p></Link>
            <Link href="/blog/lentes-contacto-punta-cana-entrega" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Lentes en Punta Cana — guía en español</p><p className="text-xs text-gray-500 mt-0.5">Guía completa de entrega</p></Link>
            <Link href="/blog/comprar-lentes-contacto-online-republica-dominicana" className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all"><p className="text-sm font-semibold text-primary-600">→ Cómo comprar lentes online en RD</p><p className="text-xs text-gray-500 mt-0.5">Guía de compra segura</p></Link></div>
        </div>
        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6"><p className="font-bold text-gray-900 text-sm">Información verificada · Equipo ContactGo · Junio 2026</p></div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6 text-sm text-amber-900"><strong>⚠️ Aviso médico:</strong> Este artículo es informativo. Consulta a tu especialista ante cualquier duda médica.</div>
        <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe en toda República Dominicana en 24-48h</h3>
          <p className="text-sm text-gray-500 mb-4">directo del fabricante · Pago seguro con AZUL/Banco Popular</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo →</Link>
            <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta</Link>
            <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
          </div>
        </div>
      </main><Footer />
    </>
  )
}
