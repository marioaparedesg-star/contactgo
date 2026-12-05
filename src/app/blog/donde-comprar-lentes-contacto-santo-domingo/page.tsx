export const revalidate = 300

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import { CONTACTGO_INFO, getShippingPolicyText } from '@/lib/contactgo-policy'
import { getPreciosActuales, formatPrecio } from '@/lib/precios-blog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dónde comprar lentes de contacto en Santo Domingo 2026',
  description: 'Guía actualizada 2026: dónde comprar lentes de contacto certificados en Santo Domingo con entrega a domicilio según el tipo de lente y destino. ACUVUE, Air Optix, Biofinity y más.',
  alternates: { canonical: 'https://www.contactgo.net/blog/donde-comprar-lentes-contacto-santo-domingo' },
  openGraph: {
    type: 'article',
    title: 'Dónde comprar lentes de contacto en Santo Domingo',
    description: 'Guía 2026 para comprar lentes de contacto certificados en Santo Domingo. Entrega según tipo de lente y destino.',
    url: 'https://www.contactgo.net/blog/donde-comprar-lentes-contacto-santo-domingo',
    siteName: 'ContactGo',
    locale: 'es_DO',
    images: [{ url: 'https://www.contactgo.net/blog/lentes-contacto-santo-domingo.webp', width: 1200, height: 630, alt: 'Dónde comprar lentes de contacto en Santo Domingo RD' }],
  },
}

export default async function Page() {
  const precios = await getPreciosActuales([
    'acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana',
    '1-day-acuvue-moist-lentes-contacto-diarios-dominicana',
    'air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana',
    'biofinity-lentes-contacto-mensuales-coopervision-dominicana',
    'clariti-1-day-lentes-contacto-diarios-dominicana',
    'bausch-lomb-ultra-lentes-contacto-mensuales-dominicana',
    'air-optix-colors-lentes-contacto-color-dominicana',
    'proclear-multifocal-toric-lentes-contacto-dominicana',
  ])
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12 pb-24">

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Dónde comprar lentes de contacto en Santo Domingo — Guía 2026",
            "description": "Guía completa de dónde comprar lentes de contacto certificados en Santo Domingo con entrega a domicilio.",
            "author": { "@type": "Organization", "name": "Equipo ContactGo", "url": "https://www.contactgo.net/autor/equipo-contactgo" },
            "publisher": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net", "logo": { "@type": "ImageObject", "url": "https://www.contactgo.net/logo.png" } },
            "datePublished": "2026-06-01",
            "dateModified": "2026-06-20",
            "url": "https://www.contactgo.net/blog/donde-comprar-lentes-contacto-santo-domingo",
            "inLanguage": "es-DO",
            "about": { "@type": "Place", "name": "Santo Domingo", "addressCountry": "DO" }
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              { "@type": "Question", "name": "¿Dónde comprar lentes de contacto en Santo Domingo?", "acceptedAnswer": { "@type": "Answer", "text": "ContactGo es una tienda en línea 100% especializada en lentes de contacto en República Dominicana. En Santo Domingo, los lentes esféricos tienen una entrega estimada de 24–48 horas; otros tipos de lente tienen plazos propios. También encuentras lentes en clínicas oftalmológicas y algunas ópticas de la ciudad." } },
              { "@type": "Question", "name": "¿Cuánto cuestan los lentes de contacto en Santo Domingo?", "acceptedAnswer": { "@type": "Answer", "text": "Los precios varían según la marca y tipo. En ContactGo los lentes ACUVUE Oasys están desde RD$3,875, Biofinity desde RD$4,750 y Air Optix desde RD$4,375, con entrega incluida en Santo Domingo." } },
              { "@type": "Question", "name": "¿Hay entrega a domicilio de lentes de contacto en Santo Domingo?", "acceptedAnswer": { "@type": "Answer", "text": "Sí. ContactGo ofrece entrega en 24 a 72 horas en todo el país y áreas metropolitanas como Boca Chica, San Cristóbal, La Romana y alrededores." } }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.contactgo.net/blog" },
              { "@type": "ListItem", "position": 3, "name": "Lentes en Santo Domingo", "item": "https://www.contactgo.net/blog/donde-comprar-lentes-contacto-santo-domingo" }
            ]
          }
        ]) }} />

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary-600">Blog</Link>
          <span>/</span>
          <span className="text-gray-600">Lentes en Santo Domingo</span>
        </div>

        <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">📍 Guía local</span>

        <h1 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-2">
          Dónde comprar lentes de contacto en Santo Domingo — Guía 2026
        </h1>

        <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">CG</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Equipo ContactGo</p>
            <p className="text-xs text-gray-500">Santo Domingo, República Dominicana · Actualizado junio 2026</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400 mb-6">
          <span>📅 Actualizado: junio 2026</span>
          <span>·</span>
          <span>⏱ 8 min lectura</span>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">

          <p>Encontrar <strong>lentes de contacto certificados en Santo Domingo</strong> solía ser complicado. Largas esperas en clínicas, desplazamientos innecesarios y precios poco transparentes hacían que conseguir los lentes correctos fuera una odisea. En esta guía actualizada para 2026, te explicamos todas las opciones disponibles en la capital dominicana — incluyendo la manera más rápida y conveniente que existe hoy.</p>

          {/* Quick answer box */}
          <div className="bg-teal-50 border-2 border-primary-200 rounded-2xl p-5">
            <p className="text-sm font-bold text-primary-800 mb-2">⚡ Respuesta rápida</p>
            <p className="text-sm text-primary-700">Puedes comprar en línea a través de <strong>ContactGo</strong>, una tienda especializada en lentes de contacto con catálogo actualizado y entrega a domicilio según la categoría del lente y la zona. No necesitas desplazarte para realizar el pedido.</p>
            <Link href="/catalogo" className="mt-3 inline-block bg-teal-500 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-teal-600 transition-colors">
              Ver catálogo completo →
            </Link>
          </div>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Opciones para comprar lentes de contacto en Santo Domingo</h2>
            <p>En Santo Domingo existen básicamente tres formas de conseguir lentes de contacto:</p>

            <div className="space-y-5 mt-4">

              {/* Opción 1: Online */}
              <div className="border-2 border-primary-200 rounded-2xl p-5 bg-teal-50/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">1. Compra online con entrega a domicilio</h3>
                  <span className="text-xs bg-teal-500 text-white font-bold px-2 py-0.5 rounded-full">⭐ Recomendado</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">La opción más conveniente para la mayoría de habitantes de Santo Domingo. Compras desde el teléfono o computadora y recibes los lentes en tu casa u oficina en 24 a 72 horas.</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-white">
                        <th className="p-2 text-left border border-primary-100 font-bold">Característica</th>
                        <th className="p-2 text-center border border-primary-100 font-bold text-primary-700">ContactGo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Especialización', '100% lentes de contacto'],
                        ['Marcas disponibles', 'ACUVUE, Air Optix, Biofinity, clariti 1 day y Bausch+Lomb ULTRA'],
                        ['Entrega Santo Domingo', '24 a 72 horas'],
                        ['Autenticidad', 'Canales de distribución autorizados; productos sellados en su empaque original'],
                        ['Precios', 'Desde RD$2,250'],
                        ['Pago', 'Tarjeta VISA/Mastercard (AZUL/Banco Popular)'],
                        ['Asesoría', 'WhatsApp + email'],
                        ['Calculadora de receta', '✅ Gratuita'],
                      ].map(([car, val], i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-teal-50/20'}>
                          <td className="p-2 border border-primary-100 font-medium">{car}</td>
                          <td className="p-2 border border-primary-100 text-center text-primary-700 font-medium">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Opción 2: Clínicas */}
              <div className="border border-gray-100 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 mb-3">2. Clínicas oftalmológicas y centros ópticos</h3>
                <p className="text-sm text-gray-600 mb-3">Las clínicas y centros ópticos en Santo Domingo ofrecen la ventaja de la evaluación médica presencial. Son la opción ideal si es tu primera vez usando lentes o si tienes alguna condición ocular especial que requiera evaluación.</p>
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-sm">
                  <p className="font-bold text-amber-800 mb-1">⚠️ Considera</p>
                  <ul className="text-amber-700 space-y-1">
                    <li>• Generalmente requieren cita previa</li>
                    <li>• El stock puede ser limitado</li>
                    <li>• Los precios suelen ser más altos</li>
                    <li>• El proceso puede tomar varias horas</li>
                  </ul>
                </div>
                <p className="text-sm text-gray-600 mt-3">💡 <strong>Sugerencia:</strong> Visita la clínica para obtener tu prescripción y luego compra tus lentes en ContactGo para mayor comodidad y precio competitivo.</p>
              </div>

              {/* Opción 3: Farmacias */}
              <div className="border border-gray-100 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 mb-3">3. Farmacias y tiendas generales</h3>
                <p className="text-sm text-gray-600">Algunas grandes cadenas de farmacias en Santo Domingo venden lentes de contacto básicos. La selección es muy limitada y generalmente no incluyen los modelos de silicona hidrogel premium.</p>
                <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-sm mt-3">
                  <p className="font-bold text-red-700 mb-1">❌ Limitaciones importantes</p>
                  <ul className="text-red-600 space-y-1">
                    <li>• Stock muy limitado — solo marcas básicas</li>
                    <li>• No siempre tienen tu graduación específica</li>
                    <li>• Poco asesoramiento especializado</li>
                    <li>• No suelen tener lentes tóricos ni multifocales</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Marcas disponibles para entrega en Santo Domingo</h2>
            <p>Desde ContactGo puedes recibir todas estas marcas directamente en tu puerta en Santo Domingo:</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { marca: 'ACUVUE®', productos: ['ACUVUE Oasys', '1-DAY ACUVUE Moist', 'ACUVUE Oasys Astig', 'ACUVUE Multifocal'], link: '/marca/acuvue' },
                { marca: 'AIR OPTIX®', productos: ['Air Optix HydraGlyde', 'Air Optix Colors', 'Air Optix Multifocal'], link: '/marca/alcon' },
                { marca: 'CooperVision', productos: ['Biofinity', 'Biofinity Toric', 'clariti 1 day', 'Proclear'], link: '/marca/coopervision' },
                { marca: 'Bausch+Lomb', productos: ['BL ULTRA', 'BL Ultra Astig'], link: '/marca/bausch-lomb' },
              ].map(({ marca, productos, link }) => (
                <Link key={link} href={link} className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:shadow-sm transition-all">
                  <p className="font-bold text-gray-900 text-sm mb-2">{marca}</p>
                  <ul className="space-y-0.5">
                    {productos.map(p => (
                      <li key={p} className="text-xs text-gray-500 flex items-center gap-1">
                        <span className="text-green-500">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Precios de lentes de contacto en Santo Domingo 2026</h2>
            <p>Los precios en ContactGo para entrega en Santo Domingo:</p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="p-3 text-left border border-gray-100 font-bold">Producto</th>
                    <th className="p-3 text-center border border-gray-100 font-bold">Tipo</th>
                    <th className="p-3 text-right border border-gray-100 font-bold">Precio</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['ACUVUE Oasys 6u', 'Quincenal', formatPrecio(precios['acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana'])],
                    ['1-DAY ACUVUE Moist 30u', 'Diario', formatPrecio(precios['1-day-acuvue-moist-lentes-contacto-diarios-dominicana'])],
                    ['Air Optix HydraGlyde 6u', 'Mensual', formatPrecio(precios['air-optix-plus-hydraglyde-lentes-contacto-mensuales-dominicana'])],
                    ['Biofinity 6u', 'Mensual', formatPrecio(precios['biofinity-lentes-contacto-mensuales-coopervision-dominicana'])],
                    ['clariti 1 day 30u', 'Diario', formatPrecio(precios['clariti-1-day-lentes-contacto-diarios-dominicana'])],
                    ['BL ULTRA 6u', 'Mensual', formatPrecio(precios['bausch-lomb-ultra-lentes-contacto-mensuales-dominicana'])],
                    ['Air Optix Colors 2u', 'Mensual/color', formatPrecio(precios['air-optix-colors-lentes-contacto-color-dominicana'])],
                  ].map(([prod, tipo, precio], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-100 font-medium">{prod}</td>
                      <td className="p-3 border border-gray-100 text-center text-gray-500">{tipo}</td>
                      <td className="p-3 border border-gray-100 text-right font-bold text-primary-600">{precio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">{getShippingPolicyText()} Los precios de producto se consultan en el catálogo y pueden cambiar.</p>
            <Link href="/catalogo" className="mt-3 inline-block text-sm text-primary-600 font-semibold hover:underline">Ver todos los precios en el catálogo →</Link>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Cómo funciona la entrega en Santo Domingo?</h2>
            <div className="space-y-3">
              {[
                { paso: '1', titulo: 'Haz tu pedido online', desc: 'Selecciona tu lente, ingresa tu prescripción y paga de forma segura con tu tarjeta. El proceso toma menos de 3 minutos.' },
                { paso: '2', titulo: 'Confirmación inmediata', desc: 'Recibes confirmación por email y WhatsApp con el número de tu pedido.' },
                { paso: '3', titulo: 'Entrega estimada según tipo de lente', desc: 'Para lentes esféricos en Santo Domingo y Gran Santo Domingo, el plazo estimado es de 24–48 horas. Otros tipos de lente tienen plazos específicos según la categoría.' },
                { paso: '4', titulo: 'Recibe en casa u oficina', desc: 'El mensajero te contacta para coordinar la entrega. Sin necesidad de estar en un punto específico.' },
              ].map(({ paso, titulo, desc }) => (
                <div key={paso} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-black shrink-0">
                    {paso}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{titulo}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">¿Necesitas receta? Así te ayudamos</h2>
            <p>Si tienes una prescripción actualizada de tu optometrista u oftalmólogo, puedes comprar directamente. Si no estás seguro de qué lente necesitas, ContactGo ofrece herramientas gratuitas:</p>
            <div className="grid gap-3 mt-4">
              {[
                { titulo: '🧮 Calculadora de receta gratuita', desc: 'Ingresa los valores de tu receta y te mostramos los lentes más compatibles.', link: '/receta', cta: 'Usar calculadora' },
                { titulo: '📖 Guía para leer tu receta', desc: 'Aprende qué significa cada valor: SPH, CYL, AXIS, BC, DIA.', link: '/blog/como-leer-receta-optica-rd', cta: 'Leer guía' },
                { titulo: '💬 Asesoría por WhatsApp', desc: 'Escríbenos y te ayudamos a encontrar el lente correcto.', link: '/contacto', cta: 'Escribir ahora' },
              ].map(({ titulo, desc, link, cta }) => (
                <Link key={link} href={link} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-teal-50/20 transition-all">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{titulo}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                  </div>
                  <span className="text-primary-600 text-xs font-bold shrink-0 ml-3">{cta} →</span>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section id="faq">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Preguntas frecuentes</h2>
            <div className="space-y-3">
              {[
                { q: '¿Dónde comprar lentes de contacto en Santo Domingo?', a: 'ContactGo es una tienda en línea 100% especializada en lentes de contacto. Para lentes esféricos, el plazo estimado en Santo Domingo es de 24–48 horas; otros tipos de lente tienen plazos específicos. También puedes encontrarlos en clínicas oftalmológicas de la ciudad.' },
                { q: '¿Cuánto cuestan los lentes de contacto en Santo Domingo?', a: 'En el catálogo ContactGo puedes consultar los precios vigentes por marca, categoría y presentación: Air Optix COLORS {formatPrecio(precios['air-optix-colors-lentes-contacto-color-dominicana'])}; ACUVUE Oasys {formatPrecio(precios['acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana'])}; Biofinity esférico {formatPrecio(precios['biofinity-lentes-contacto-mensuales-coopervision-dominicana'])}; y Proclear Multifocal Toric {formatPrecio(precios['proclear-multifocal-toric-lentes-contacto-dominicana'])}.' },
                { q: '¿Hay entrega a domicilio en Santo Domingo?', a: 'Sí. Realizamos entregas a domicilio. En Santo Domingo, los lentes esféricos tienen un plazo estimado de 24–48 horas; los demás productos dependen de su categoría y disponibilidad.' },
                { q: '¿Los lentes de ContactGo son certificados?', a: 'Trabajamos a través de canales de distribución autorizados y entregamos los productos sellados en su empaque original.' },
                { q: '¿Necesito receta para comprar lentes en Santo Domingo?', a: 'Para lentes graduados, sí. Para lentes de color sin graduación, no. Si tienes tu prescripción de tu optometrista, puedes comprar directamente. Si no estás seguro, usa nuestra calculadora de receta gratuita.' },
              ].map(({ q, a }, i) => (
                <details key={i} className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-gray-900 text-sm list-none">
                    {q}
                    <svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-gray-900 mb-3">Conclusión</h2>
            <p>Comprar lentes de contacto en Santo Domingo puede hacerse en línea, sin desplazarte para completar el pedido. ContactGo trabaja a través de canales de distribución autorizados y coordina la entrega según el tipo de lente y la zona.</p>
            <p className="mt-3">Si es la primera vez que compras lentes, visita a tu optometrista para obtener tu prescripción. Luego, el siguiente paso es simplemente elegir tu marca favorita en nuestro catálogo y coordinar la entrega a tu dirección en Santo Domingo.</p>
          </section>

          <div className="grid gap-3">
            <h3 className="font-bold text-gray-900 text-lg">Guías relacionadas</h3>
            {[
              { href: '/lentes-de-contacto/santo-domingo', titulo: '→ Lentes de contacto en Santo Domingo', desc: 'Página especializada en tu ciudad' },
              { href: '/blog/cuanto-cuestan-lentes-contacto-rd', titulo: '→ Cuánto cuestan los lentes en RD 2026', desc: 'Guía de precios completa y actualizada' },
              { href: '/blog/comprar-lentes-de-contacto-online-republica-dominicana', titulo: '→ Cómo comprar lentes online con seguridad', desc: 'Guía de compra segura en RD' },
              { href: '/blog/que-son-los-lentes-de-contacto', titulo: '→ Qué son los lentes de contacto', desc: 'Guía completa para principiantes' },
            ].map(({ href, titulo, desc }) => (
              <Link key={href} href={href} className="border border-gray-100 rounded-xl p-3 hover:border-primary-200 hover:bg-teal-50/20 transition-all">
                <p className="text-sm font-semibold text-primary-600">{titulo}</p>
                <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-2">Entrega estimada de esféricos en Santo Domingo: 24–48 horas</h3>
          <p className="text-sm text-gray-600 mb-1">Catálogo especializado, canales de distribución autorizados y pago seguro con AZUL.</p>
          <p className="text-xs text-gray-400 mb-4">Sin salir de casa · Sin esperas · Sin complicaciones</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">
              Ver catálogo y precios →
            </Link>
            <Link href="/receta" className="inline-flex items-center justify-center gap-2 bg-white border border-primary-200 text-primary-600 font-bold px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors text-sm">
              Calcular mi receta
            </Link>
            <a href="https://wa.me/18096942268?text=Hola%2C%20quiero%20comprar%20lentes%20de%20contacto%20con%20entrega%20en%20Santo%20Domingo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#20ba58] transition-colors text-sm">
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
