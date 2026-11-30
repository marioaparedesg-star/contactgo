export const revalidate = 86400

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

// canonical
export const metadata = {
  openGraph: {
    images: [{ url: 'https://www.contactgo.net/og-image.jpg', width: 1200, height: 630 }],
    title: 'Lentes de Contacto para Ojos Secos',
    url: 'https://www.contactgo.net/blog/ojos-secos-lentes-contacto',
    siteName: 'ContactGo',
    locale: 'es_DO',
    type: 'article',
  },
  alternates: { canonical: 'https://www.contactgo.net/blog/ojos-secos-lentes-contacto' },
  title: 'Ojos secos y lentes de contacto: soluciones reales — ContactGo',
  description: 'Tienes ojos secos y usas lentes de contacto? Descubre qué productos y marcas funcionan mejor para mantener tus ojos hidratados en RD.',
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Ojos secos y lentes de contacto — Soluci</span>
        </div>

        <div className="mb-2"><Link href="/blog" className="text-sm text-primary-600 font-semibold">← Blog</Link></div>
        <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">Salud ocular</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Ojos secos y lentes de contacto: guía completa</h1>
                <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">CG</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Equipo ContactGo</p>
            <p className="text-xs text-gray-500">Especialistas en salud visual · Revisado por optómetra certificado</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span>📅 10 de mayo, 2026</span>
          <span>·</span>
          <Link href="/autor/equipo-contactgo" className="hover:text-primary-600 transition-colors">✍️ Equipo ContactGo</Link>
          <span>·</span>
          <span>⏱ 5 min lectura</span>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 list-decimal list-inside">
            <li key="0"><a href="#causas" className="text-primary-600 hover:underline text-sm">Por qué se secan los ojos con lentes</a></li>
            <li key="1"><a href="#lentes" className="text-primary-600 hover:underline text-sm">Mejores lentes para ojos secos</a></li>
            <li key="2"><a href="#gotas" className="text-primary-600 hover:underline text-sm">Gotas compatibles con lentes</a></li>
            <li key="3"><a href="#habitos" className="text-primary-600 hover:underline text-sm">Hábitos que ayudan</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline text-sm">Preguntas frecuentes</a></li>
          </ol>
        </div>


        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>Las molestias de sequedad pueden aparecer en algunas personas que usan lentes de contacto. El ambiente, el tiempo frente a pantallas, ciertos medicamentos, la película lagrimal y el ajuste del lente pueden influir. La causa y el manejo dependen de cada persona.</p>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">¿Por qué se secan los ojos con lentes?</h2>
            <p>El uso de pantallas puede reducir la frecuencia del parpadeo y favorecer molestias; el aire acondicionado y los ambientes secos también pueden influir. Sin embargo, la sequedad no tiene una sola causa y no debe atribuirse automáticamente al lente.</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Lentes diseñados para ojos secos</h2>
            {[
              { nombre: 'ACUVUE® OASYS® with HYDRACLEAR®', detalle: 'Tecnología HYDRACLEAR PLUS. La comodidad varía según la persona y la adaptación; consulta las características del producto y la indicación de tu profesional.', href: '/producto/acuvue-oasys-lentes-contacto-silicona-hidrogel-dominicana' },
              { nombre: 'Bausch+Lomb ULTRA®', detalle: 'Tecnología MoistureSeal. La comodidad depende de factores individuales, del ajuste y de las condiciones de uso.', href: '/producto/bausch-lomb-ultra-lentes-contacto-mensuales-dominicana' },
              { nombre: 'AIR OPTIX® plus HydraGlyde®', detalle: 'Tecnología HydraGlyde. Revisa las indicaciones del fabricante y confirma con tu profesional si este lente es adecuado para ti.', href: '/producto/air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana' },
            ].map(p => (
              <div key={p.nombre} className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
                <h3 className="font-bold text-gray-900 mb-1">{p.nombre}</h3>
                <p className="text-sm text-gray-600 mb-2">{p.detalle}</p>
                <Link href={p.href} className="text-sm text-primary-600 font-semibold">Ver producto →</Link>
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Gotas para usar con lentes de contacto</h2>
            <p className="mb-3 text-sm">Las gotas no son intercambiables: revisa el etiquetado y las instrucciones del fabricante. Utiliza únicamente productos cuya compatibilidad con tus lentes esté indicada o confirmada por tu profesional.</p>
            {[
              { nombre: 'Systane Ultra', desc: 'Confirma en el envase la compatibilidad con tu tipo de lente y sigue las instrucciones del fabricante.', href: '/catalogo' },
              { nombre: 'Prolub Ofteno', desc: 'Verifica la compatibilidad indicada en el envase antes de usarla con los lentes puestos.', href: '/catalogo' },
              { nombre: 'Refresh Optive Advanced', desc: 'Consulta las indicaciones del fabricante y de tu profesional para determinar si corresponde a tu caso.', href: '/catalogo' },
            ].map(g => (
              <div key={g.nombre} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl mb-2">
                <span className="text-2xl">💧</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{g.nombre}</p>
                  <p className="text-xs text-gray-600 mb-1">{g.desc}</p>
                  <Link href={g.href} className="text-xs text-primary-600 font-semibold">Ver →</Link>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-3">5 hábitos para reducir la sequedad</h2>
            <ol className="space-y-2 text-sm list-none">
              {[
                'Parpadea conscientemente cada 20 minutos al trabajar frente a pantalla',
                'Utiliza gotas únicamente si son adecuadas para tus lentes y según las instrucciones del producto o de tu profesional',
                'Mantén humidificadores en tu oficina o habitación con AC',
                'No uses lentes más horas de las recomendadas — respeta el horario de tu tipo de lente',
                'Respeta el horario de uso y reemplazo indicado para tu lente; no prolongues su uso para compensar días de descanso',
              ].map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-6 h-6 bg-teal-50 text-primary-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-gray-700">{h}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-5 text-center">
            <p className="font-bold text-gray-900 mb-2">¿Cuándo ver a un oftalmólogo?</p>
            <p className="text-sm text-gray-600">Si la sequedad persiste incluso con gotas y cambiando de marca de lentes, puede ser síndrome de ojo seco clínico que requiere tratamiento médico. No lo ignores — puede afectar la córnea.</p>
          </div>
        </div>
      
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Article", "MedicalWebPage"],
        "headline": "Ojos secos y lentes de contacto: soluciones reales",
        "author": {"@type": "Organization", "name": "Equipo Editorial ContactGo", "url": "https://www.contactgo.net/autor/equipo-contactgo"},
        "publisher": {"@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": {"@type": "ImageObject", "url": "https://www.contactgo.net/logo.png"}},
        "datePublished": "2026-05-10",
        "dateModified": "2026-11-30",
      "medicalAudience": {"@type": "MedicalAudience", "audienceType": "Patient"},
        "inLanguage": "es-DO",
        "url": "https://www.contactgo.net/blog/ojos-secos-lentes-contacto"
      })}} />
      
          {/* Nota informativa; no atribuir revisión clínica no documentada. */}
        <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4 my-6">
          <div className="flex items-start gap-3">
            <div className="shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="text-sm">
              <p className="font-bold text-gray-900 mb-0.5">Información médica revisada</p>
              <p className="text-gray-600 leading-relaxed">
                Escrito por <strong>Equipo ContactGo</strong>, Especialistas en Salud Visual · · <span className="text-gray-400"> Última revisión: mayo 2026</span>
              </p>
            </div>
          </div>
        </div>
        {/* Disclaimer médico */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-8 text-sm text-amber-900">
            <strong>⚠️ Aviso médico:</strong> Este artículo es informativo y no sustituye la consulta con un profesional óptico u oftalmólogo. Los lentes de contacto son productos sanitarios que requieren prescripción. Si experimentas molestias, suspende su uso y consulta a tu especialista.
          </div>
      
        <div className="mt-10 bg-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <p className="text-sm text-gray-600 mb-3">Gotas y soluciones para ojos secos</p>
          <Link href="/catalogo?tipo=solucion" className="inline-flex items-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">
            Ver soluciones hidratantes →
          </Link>
        </div>

        <section id="faq">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
          <div className="space-y-3">
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo usar lentes de contacto si tengo ojos secos?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí, en la mayoría de los casos. Existen lentes especialmente diseñados para ojos secos como el Air Optix HydraGlyde (tecnología HydraGlyde) o el Biofinity (Aquaform). Para casos severos, consulta a tu oftalmólogo.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué lentes de contacto son mejores para ojos secos?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Los de silicona hidrogel con tecnologías de hidratación avanzada: Air Optix plus HydraGlyde, Biofinity, ACUVUE Oasys y BL ULTRA son los más recomendados. Todos están disponibles en ContactGo con entrega en toda RD.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué gotas puedo usar con lentes de contacto?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Gotas lubricantes compatibles con lentes de contacto como Refresh Tears y Prolub Hyfresh. Evita gotas vasoconstrictoras (&quot;quita el rojo&quot;) que no son compatibles con lentes. Siempre verifica que la etiqueta indique &quot;compatible con lentes de contacto&quot;.</p>
          </details>
          </div>
        </section>

        <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Recibe tus productos con entrega estimada según su categoría</h3>
          <p className="text-sm text-gray-500 mb-4">directo del fabricante · Directo del fabricante · Pago seguro con AZUL</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo completo →</Link>
            <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">Calcular mi receta gratis</Link>
            <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">Comprar por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
