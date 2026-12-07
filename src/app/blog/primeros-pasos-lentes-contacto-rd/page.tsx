export const revalidate = 86400

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import PrecioVivo from '@/components/ui/PrecioVivo'

// canonical
export const metadata = {
  openGraph: {
    images: [{ url: 'https://www.contactgo.net/og-image.jpg', width: 1200, height: 630 }],
    title: 'Primeros Pasos con Lentes de Contacto en RD',
    url: 'https://www.contactgo.net/blog/primeros-pasos-lentes-contacto-rd',
    siteName: 'ContactGo',
    locale: 'es_DO',
    type: 'article',
  },
  alternates: { canonical: 'https://www.contactgo.net/blog/primeros-pasos-lentes-contacto-rd' },
  title: 'Primeros pasos con lentes de contacto en RD — ContactGo',
  description: 'Guía completa para quienes quieren empezar a usar lentes de contacto en República Dominicana. Qué necesitas, cómo empezar y qué esperar.',
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link><span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link><span>/</span>
          <span className="text-gray-600">Primeros pasos con lentes de contacto en</span>
        </div>

        <div className="mb-2"><Link href="/blog" className="text-sm text-primary-600 font-semibold">← Blog</Link></div>
        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Principiantes</span>
        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">Primeros pasos con lentes de contacto en República Dominicana</h1>
                <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">CG</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Equipo ContactGo</p>
            <p className="text-xs text-gray-500">Contenido informativo del equipo editorial de ContactGo</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span>📅 10 de mayo, 2026</span>
          <span>·</span>
          <Link href="/autor/equipo-contactgo" className="hover:text-primary-600 transition-colors">✍️ Equipo ContactGo</Link>
          <span>·</span>
          <span>⏱ 7 min lectura</span>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 my-6">
          <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">📋 En este artículo</p>
          <ol className="space-y-1.5 list-decimal list-inside">
            <li key="0"><a href="#receta" className="text-primary-600 hover:underline text-sm">Cómo obtener tu receta</a></li>
            <li key="1"><a href="#elegir" className="text-primary-600 hover:underline text-sm">Elegir tus primeros lentes</a></li>
            <li key="2"><a href="#comprar" className="text-primary-600 hover:underline text-sm">Dónde comprar en RD</a></li>
            <li key="3"><a href="#empezar" className="text-primary-600 hover:underline text-sm">Cómo empezar a usarlos</a></li>
            <li key="4"><a href="#faq" className="text-primary-600 hover:underline text-sm">Preguntas frecuentes</a></li>
          </ol>
        </div>


        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>Cada semana decenas de dominicanos se plantean pasar de las gafas a los lentes de contacto. Si estás en ese grupo, esta guía es para ti. Aquí va todo lo que necesitas saber antes de hacer tu primera compra.</p>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Paso 1: Visita a un optometrista</h2>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
              <p className="text-sm text-blue-800">Antes de comprar cualquier lente de contacto, necesitas una <strong>adaptación de lentes de contacto</strong> con un optometrista o oftalmólogo. Esto es diferente a tu receta de gafas — el profesional medirá la curvatura de tu córnea (BC), el diámetro de tu ojo y evaluará si eres candidato a usar lentes de contacto.</p>
              <p className="text-sm text-blue-800 mt-2">Esta consulta toma 20-30 minutos y deja una receta específica para lentes de contacto con los parámetros BC (curva base) y DIA (diámetro).</p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Paso 2: Entiende tu receta de lentes de contacto</h2>
            <div className="bg-gray-50 rounded-2xl p-4 font-mono text-sm mb-3">
              <p className="font-sans font-bold text-gray-700 mb-2">Ejemplo de receta:</p>
              <p>OD: SPH -2.75 / BC 8.6 / DIA 14.0</p>
              <p>OS: SPH -3.00 / CYL -0.75 / AXIS 180 / BC 8.7 / DIA 14.2</p>
            </div>
            <div className="space-y-2 text-sm">
              {[
                { sigla: 'SPH', desc: 'Esférico — tu graduación principal. Negativo = miopía, positivo = hipermetropía' },
                { sigla: 'CYL', desc: 'Cilindro — corrección para astigmatismo. Si tienes este valor, necesitas lentes tóricos' },
                { sigla: 'AXIS', desc: 'Eje — dirección del astigmatismo. Va de 0° a 180°' },
                { sigla: 'BC', desc: 'Curva base — curvatura del lente que se adapta a tu córnea' },
                { sigla: 'DIA', desc: 'Diámetro — tamaño total del lente' },
                { sigla: 'ADD', desc: 'Adición — corrección extra para ver de cerca. Solo en multifocales' },
              ].map(s => (
                <div key={s.sigla} className="flex items-start gap-2">
                  <span className="font-bold text-primary-600 w-12 shrink-0">{s.sigla}</span>
                  <span className="text-gray-600">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Paso 3: Elige el tipo de lente correcto</h2>
            <div className="space-y-3">
              {[
                { tipo: 'Lentes diarios — recomendados para principiantes', desc: 'Sin mantenimiento, sin riesgo de errores de limpieza. Los mejores para empezar.', href: '/catalogo?tipo=esferico', badge: '⭐ Mejor para empezar' },
                { tipo: 'Lentes mensuales — si usarás lentes todos los días', desc: 'Más económicos a largo plazo. Requieren disciplina en la limpieza.', href: '/catalogo?tipo=esferico', badge: '💰 Más económico' },
              ].map(t => (
                <div key={t.tipo} className="bg-white border border-gray-100 rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-gray-900 text-sm">{t.tipo}</h3>
                    <span className="text-xs bg-teal-50 text-primary-700 px-2 py-0.5 rounded-full shrink-0">{t.badge}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{t.desc}</p>
                  <Link href={t.href} className="text-xs text-primary-600 font-semibold">Ver opciones →</Link>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-3">Paso 4: Qué comprar además de los lentes</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { item: 'Solución multipropósito', desc: 'Para limpiar y almacenar', href: '/catalogo?tipo=solucion', emoji: '🧴' },
                { item: 'Gotas lubricantes', desc: 'Para cuando sientas sequedad', href: '/catalogo?tipo=gota', emoji: '💧' },
              ].map(i => (
                <Link key={i.item} href={i.href} className="bg-gray-50 rounded-2xl p-4 text-center hover:bg-teal-50 transition-all">
                  <span className="text-2xl block mb-1">{i.emoji}</span>
                  <p className="font-semibold text-sm text-gray-900">{i.item}</p>
                  <p className="text-xs text-gray-500">{i.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-3">Qué esperar las primeras semanas</h2>
            <ul className="space-y-2 text-sm">
              {[
                'Es normal sentir el lente los primeros días — tu ojo se adapta en 1-2 semanas',
                'Empieza usando los lentes 4-6 horas diarias y aumenta gradualmente',
                'Si sientes ardor intenso, visión borrosa o enrojecimiento — quítatelos y descansa',
                'La sensación de "algo en el ojo" desaparece completamente con la adaptación',
                'Si en 2-3 semanas sigues con molestias, regresa al optometrista — puede ser un ajuste de parámetros',
              ].map((p, i) => <li key={i} className="flex items-start gap-2"><span className="text-primary-500">→</span>{p}</li>)}
            </ul>
          </div>

          <div className="bg-teal-500 rounded-2xl p-5 text-white">
            <h3 className="font-bold text-lg mb-2">¿Listo para tu primera compra?</h3>
            <p className="text-sm text-white/80 mb-3">En ContactGo tenemos soporte por WhatsApp para ayudarte a elegir el primer lente correcto según tu receta.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link href="/receta" className="bg-white text-primary-700 font-bold px-4 py-2.5 rounded-2xl text-sm text-center hover:bg-gray-50 transition-all">
                Buscar con mi receta
              </Link>
              <a href="https://wa.me/18096942268?text=Hola%2C%20soy%20nuevo%20usando%20lentes%20y%20necesito%20ayuda%20para%20elegir"
                target="_blank" rel="noopener noreferrer"
                className="border-2 border-white/50 text-white font-bold px-4 py-2.5 rounded-2xl text-sm text-center hover:bg-white/10 transition-all">
                💬 Hablar con asesor
              </a>
            </div>
          </div>
        </div>
      
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Article", "MedicalWebPage"],
        "headline": "Primeros pasos con lentes de contacto en RD",
        "author": {"@type": "Organization", "name": "Equipo Editorial ContactGo", "url": "https://www.contactgo.net/autor/equipo-contactgo"},
        "publisher": {"@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": {"@type": "ImageObject", "url": "https://www.contactgo.net/logo.png"}},
        "datePublished": "2026-05-10",
        "dateModified": "2026-05-17", "lastReviewed": "2026-05-19",
      "reviewedBy": {
        "@type": "Organization",
        "name": "Comité de Optometría de ContactGo",
        "url": "https://www.contactgo.net/autor/equipo-contactgo"
      },
      "specialty": "Optometry",
      "medicalAudience": {"@type": "MedicalAudience", "audienceType": "Patient"},
        "inLanguage": "es-DO",
        "url": "https://www.contactgo.net/blog/primeros-pasos-lentes-contacto-rd"
      })}} />
      
          {/* Autor médico verificado */}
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
                Contenido editorial de <strong>Equipo ContactGo</strong> · <span className="text-gray-400">Publicado: mayo 2026</span>
              </p>
            </div>
          </div>
        </div>
        {/* Disclaimer médico */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-8 text-sm text-amber-900">
            <strong>⚠️ Aviso médico:</strong> Este artículo es informativo y no sustituye la consulta con un profesional óptico u oftalmólogo. Los lentes de contacto son productos sanitarios que requieren prescripción. Si experimentas molestias, suspende su uso y consulta a tu especialista.
          </div>

        <section id="faq">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
          <div className="space-y-3">
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Qué necesito para empezar a usar lentes de contacto en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Necesitas: una receta óptica actualizada de tu optometrista, los lentes de tu graduación, solución multipropósito (si son quincenales/mensuales), y aprender la técnica de colocación. En ContactGo encuentras todo esto con entrega a domicilio.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Puedo comprar lentes de contacto sin ir a una óptica en RD?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">Sí. Si ya tienes tu receta actualizada, puedes comprar directamente en ContactGo online. Si no tienes receta, primero visita a un optometrista para obtenerla, luego compra en ContactGo con entrega en 24-48h.</p>
          </details>
          <details className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">¿Cuánto cuesta empezar con lentes de contacto en República Dominicana?<svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></summary>
            <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">La primera caja de lentes mensuales básicos (por ejemplo ACUVUE Oasys, 6 lentes) cuesta RD$3,500. Añade solución multipropósito (RD$650) para el primer mes: inversión inicial de aproximadamente RD$4,150.</p>
          </details>
          </div>
        </section>

        <div className="mt-6 p-4 bg-gray-50 rounded-2xl">
          <p className="text-sm font-bold text-gray-900 mb-3">Productos recomendados en ContactGo</p>
          <div className="grid gap-2">
            <Link href="/producto/acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" className="text-sm text-primary-600 hover:underline">→ ACUVUE® Oasys® — Quincenal premium desde <PrecioVivo slug="acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" /></Link>
            <Link href="/producto/biofinity-lentes-contacto-mensuales-coopervision-dominicana" className="text-sm text-primary-600 hover:underline">→ Biofinity® — Mensual alto oxígeno desde <PrecioVivo slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" /></Link>
            <Link href="/producto/air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" className="text-sm text-primary-600 hover:underline">→ Air Optix® HydraGlyde® — Mensual Alcon desde <PrecioVivo slug="air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana" /></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
