export const revalidate = 3600

import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Ayuda — Envíos, Devoluciones, Guía Médica | ContactGo RD',
  description: 'Centro de ayuda ContactGo: envíos, devoluciones, tiempos de adaptación, lentes secos, errores comunes y guía completa de lentes de contacto en República Dominicana.',
  alternates: { canonical: 'https://www.contactgo.net/ayuda' },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "¿Cuánto tarda en llegar mi pedido?", "acceptedAnswer": { "@type": "Answer", "text": "Esféricos: 24 a 48 horas en Santo Domingo y 24 a 72 horas en el interior; color: 24 a 48 horas; multifocales: 1 a 5 días; tóricos: elaboración de 25 a 45 días; soluciones y gotas: 24 a 48 horas." } },
    { "@type": "Question", "name": "¿Cuánto tiempo toma adaptarse a los lentes de contacto?", "acceptedAnswer": { "@type": "Answer", "text": "La mayoría de personas se adaptan en 1-2 semanas. Durante los primeros días es normal sentir algo de molestia leve. Si el malestar persiste más de 2 semanas, consulta a tu optometrista." } },
    { "@type": "Question", "name": "¿Qué hago si siento los lentes secos?", "acceptedAnswer": { "@type": "Answer", "text": "Usa gotas lubricantes compatibles con lentes de contacto (como Refresh, Systane o Blink). Asegúrate de no usar lentes más horas de lo recomendado y de hidratarte bien." } },
    { "@type": "Question", "name": "¿Cuándo debo dejar de usar lentes de contacto?", "acceptedAnswer": { "@type": "Answer", "text": "Deja de usarlos si tienes ojo rojo, dolor, visión borrosa repentina, secreción o infección. Consulta a tu médico antes de volver a usarlos." } },
    { "@type": "Question", "name": "¿Cuál es la diferencia entre silicona hidrogel e hidrogel?", "acceptedAnswer": { "@type": "Answer", "text": "La silicona hidrogel permite hasta 6 veces más oxígeno al ojo, es más saludable para uso prolongado. El hidrogel tradicional es más económico y cómodo para uso ocasional." } },
  ]
}

const SECCIONES = [
  {
    id: 'envios', icon: 'truck', titulo: 'Envíos y Entregas',
    items: [
      { q: '¿Cuánto tarda en llegar mi pedido?', a: 'Esféricos: 24 a 48 horas en Santo Domingo y 24 a 72 horas en el interior; color: 24 a 48 horas; multifocales: 1 a 5 días; tóricos: elaboración de 25 a 45 días; soluciones y gotas: 24 a 48 horas.' },
      { q: '¿Por qué los lentes tóricos tardan más en llegar?', a: 'Los lentes tóricos (para astigmatismo) se elaboran según la graduación exacta de cada paciente. Su entrega es de 25 a 45 días. Te notificaremos por WhatsApp sobre el estado de tu pedido.' },
      { q: '¿Cuánto cuesta el envío?', a: 'Santo Domingo y Gran Santo Domingo: RD$250. Interior del país: RD$350. Pedidos desde RD$8,000: envío GRATIS.' },
      { q: '¿Cómo sé dónde está mi pedido?', a: 'Recibirás un mensaje de WhatsApp con tu número de seguimiento. También puedes ver el estado en Mi cuenta → Pedidos.' },
      { q: '¿Entregan en toda la República Dominicana?', a: 'Sí, hacemos envíos a todo el país. En zonas de difícil acceso, el plazo puede variar; te confirmaremos cualquier ajuste antes del despacho.' },
      { q: '¿Puedo cambiar la dirección después de hacer el pedido?', a: 'Sí, siempre que el pedido no haya sido enviado. Escríbenos por WhatsApp lo antes posible.' },
    ],
  },
  {
    id: 'devoluciones', icon: 'refresh', titulo: 'Devoluciones y Cambios',
    items: [
      { q: '¿Puedo devolver un producto?', a: 'Las solicitudes se rigen por la Política de Devoluciones. Para cambios de opinión, los productos deben conservar sellos y empaques de seguridad intactos. Estas condiciones no eliminan derechos por defectos, errores de preparación o productos no conformes. En pedidos especiales o tóricos puedes solicitar cancelación durante las primeras 48 horas; después revisaremos el estado real del pedido y las alternativas aplicables.' },
      { q: '¿Qué productos NO son devolvibles?', a: 'Por razones de higiene: lentes de contacto abiertos, soluciones y gotas ya usadas. Solo aplica a productos sin abrir.' },
      { q: '¿Cómo inicio una devolución?', a: 'Escríbenos por WhatsApp o correo con tu número de pedido, el motivo y fotografías cuando corresponda. Te indicaremos los pasos de revisión y la solución aplicable.' },
      { q: '¿Me devuelven el dinero completo?', a: 'En un cambio de opinión elegible, el cliente asume el envío de retorno. Si hubo error de ContactGo, defecto confirmado o daño atribuible al despacho, gestionamos la solución sin trasladarte costos que legalmente no te correspondan.' },
      { q: '¿Qué pasa si recibo un producto incorrecto?', a: 'Contáctanos tan pronto lo detectes y conserva el producto y su empaque. Revisaremos el caso y coordinaremos la reposición, cambio o reembolso que corresponda, sin imponer un plazo que reduzca tus derechos legales.' },
    ],
  },
  {
    id: 'adaptacion', icon: 'eye', titulo: 'Adaptación y Uso',
    items: [
      { q: '¿Cuánto tiempo toma adaptarse a los lentes de contacto?', a: 'La mayoría de personas se adaptan en 1-2 semanas. Los primeros días es normal sentir leve sensación de cuerpo extraño. Comienza usando los lentes pocas horas e increméntalo gradualmente. Si el malestar persiste más de 2 semanas, consulta a tu optometrista.' },
      { q: '¿Cuántas horas puedo usar mis lentes al día?', a: 'En general, 10-12 horas máximo. Los lentes de silicona hidrogel permiten uso más prolongado. Nunca duermas con lentes a menos que sean específicamente aprobados para uso nocturno.' },
      { q: '¿Puedo usar lentes de contacto por primera vez sin experiencia?', a: 'Sí, pero te recomendamos que un optometrista te enseñe a ponértelos y quitártelos. La técnica correcta evita infecciones y daños al ojo.' },
      { q: '¿Qué hago si se me dobla el lente dentro del ojo?', a: 'No entres en pánico. Cierra el ojo y muévelo suavemente en círculos. El lente se reposicionará solo. Si no, aplica unas gotas y espera unos minutos antes de intentar de nuevo.' },
      { q: '¿Puedo nadar o ducharme con lentes de contacto?', a: 'No es recomendable. El agua puede contener microbios que causan infecciones graves. Retírate los lentes antes de nadar, ducharte o bañarte en el mar.' },
    ],
  },
  {
    id: 'ojos-secos', icon: 'droplet', titulo: 'Lentes Secos y Comodidad',
    items: [
      { q: '¿Por qué siento los lentes secos?', a: 'Las causas más comunes: uso prolongado (más de 10h), aire acondicionado intenso, pantallas sin pausas, deshidratación o lentes de bajo contenido de agua. Los lentes de silicona hidrogel reducen este problema significativamente.' },
      { q: '¿Qué gotas puedo usar con lentes de contacto?', a: 'Solo gotas específicas para lentes de contacto como Blink Contacts, Refresh Contacts o Systane Ultra sin conservantes. Nunca uses gotas para ojos rojos (vasoconstrictoras) con lentes puestos.' },
      { q: '¿Cuándo debo cambiar mi tipo de lente por ojo seco?', a: 'Si el ojo seco persiste más de 2 semanas con las gotas, considera cambiar a un lente de mayor contenido de agua o silicona hidrogel como ACUVUE Oasys o Biofinity. Consulta a tu optometrista.' },
      { q: '¿Los lentes diarios son mejores para ojos secos?', a: 'En general sí. Los lentes diarios siempre son frescos y no acumulan depósitos de proteínas que irritan el ojo. ACUVUE Moist y Clariti 1-Day son excelentes para ojos sensibles.' },
      { q: '¿Cómo evitar la sequedad ocular con lentes?', a: 'Sigue la regla 20-20-20: cada 20 minutos frente a pantallas, mira a 20 pies de distancia por 20 segundos. Hidrátate bien, usa humidificador si hay AC, y no sobrepases las horas recomendadas.' },
    ],
  },
  {
    id: 'errores', icon: 'alert', titulo: 'Errores Comunes',
    items: [
      { q: '¿Puedo usar el mismo par de lentes más días de lo indicado?', a: 'No. Usar lentes más tiempo del recomendado aumenta el riesgo de infecciones, úlceras corneales y daño permanente. Los plazos (diario, quincenal, mensual) existen por razones de salud, no solo de marketing.' },
      { q: '¿Puedo dormir con mis lentes de contacto?', a: 'Solo si son lentes de uso nocturno aprobados por el fabricante. Dormir con lentes convencionales reduce el oxígeno al ojo y puede causar desde irritación hasta infecciones graves.' },
      { q: '¿Está bien enjuagar los lentes con agua del grifo?', a: 'Nunca. El agua del grifo puede contener Acanthamoeba, un parásito que causa infecciones oculares muy graves. Usa siempre solución multipropósito certificada.' },
      { q: '¿Puedo compartir lentes de contacto con alguien?', a: 'Nunca. Compartir lentes transmite bacterias y virus directamente al ojo. Cada persona debe tener su propio par con su propia graduación.' },
      { q: '¿Qué pasa si uso lentes de la graduación equivocada?', a: 'Puede causar dolores de cabeza, fatiga visual y mareos. A largo plazo puede empeorar tu visión. Siempre verifica tu graduación exacta antes de pedir.' },
    ],
  },
  {
    id: 'cuando-dejar', icon: 'shield', titulo: '¿Cuándo Dejar de Usar Lentes?',
    items: [
      { q: '¿Cuáles son las señales de alarma para quitar los lentes inmediatamente?', a: 'Quítatelos de inmediato si sientes: dolor ocular intenso, enrojecimiento severo, visión borrosa repentina, sensibilidad extrema a la luz, o secreción inusual. Consulta a un médico el mismo día.' },
      { q: '¿Debo dejar de usar lentes si tengo conjuntivitis?', a: 'Sí, definitivamente. Con cualquier infección ocular, retírate los lentes y no los uses hasta que el médico lo autorice. Descarta el par que usabas cuando empezó la infección.' },
      { q: '¿Puedo usar lentes de contacto con alergias oculares?', a: 'Depende de la severidad. En épocas de alergia fuerte, es mejor descansar de los lentes o usar lentes diarios desechables. Los lentes acumulan alérgenos que empeoran los síntomas.' },
      { q: '¿Qué enfermedades impiden el uso de lentes de contacto?', a: 'Ojo seco severo, queratocono avanzado, blefaritis activa, rosácea ocular y ciertas enfermedades autoinmunes. Tu optometrista debe evaluarte individualmente.' },
      { q: '¿Con qué frecuencia debo ir al optometrista si uso lentes?', a: 'Mínimo una vez al año, incluso si no sientes molestias. La graduación cambia, la salud corneal debe monitorearse y la prescripción para lentes puede diferir de la de los espejuelos.' },
    ],
  },
  {
    id: 'materiales', icon: 'ruler', titulo: 'Diferencias entre Materiales',
    items: [
      { q: '¿Cuál es la diferencia entre silicona hidrogel e hidrogel tradicional?', a: 'La silicona hidrogel transmite hasta 6 veces más oxígeno al ojo, permitiendo uso más prolongado y menor riesgo de hipoxia corneal. El hidrogel tradicional es más económico y suficiente para uso ocasional (pocas horas/día). Para uso diario intensivo, la silicona hidrogel es superior.' },
      { q: '¿Qué lentes tienen más contenido de agua?', a: 'Los hidrogeles tradicionales suelen tener 38-75% de agua. Más agua no siempre es mejor — los lentes muy húmedos evaporan más rápido y pueden resecar el ojo. La silicona hidrogel logra alta transmisión de oxígeno con menos agua.' },
      { q: '¿Qué significa la curva base (BC) de un lente?', a: 'La curva base mide la curvatura del lente (en mm). Debe coincidir con la curvatura de tu córnea. La mayoría de personas usan 8.3-8.7mm. Un lente con BC incorrecta puede moverse demasiado o apretar el ojo.' },
      { q: '¿Qué es el diámetro del lente y por qué importa?', a: 'El diámetro (13.8-14.5mm típicamente) determina la cobertura de la córnea. Los lentes de color suelen ser más grandes. Un diámetro incorrecto puede causar incomodidad o visión reducida.' },
      { q: '¿Existen lentes para astigmatismo de alta graduación?', a: 'Sí. Los lentes tóricos están diseñados específicamente para astigmatismo. Para graduaciones muy altas (más de -3.00 CYL), existen lentes especializados como Biofinity XR Toric. Siempre necesitas una prescripción específica para lentes tóricos.' },
    ],
  },
  {
    id: 'garantias', icon: 'award', titulo: 'Garantías y Autenticidad',
    items: [
      { q: '¿Son certificados los productos?', a: 'Los productos se entregan en el empaque correspondiente y con los sellos de fábrica cuando aplique. Si detectas señales de manipulación o una anomalía, no lo utilices y presenta una reclamación.' },
      { q: '¿Los lentes están dentro de su fecha de vencimiento?', a: 'Sí, todos los productos tienen al menos 18 meses de vida útil desde la fecha de compra.' },
      { q: '¿Qué garantía tienen los lentes de contacto?', a: 'Reporta cualquier defecto, daño, faltante o empaque comprometido. Evaluaremos la evidencia y, según el caso y la normativa, coordinaremos reposición, cambio o reembolso.' },
    ],
  },
  {
    id: 'pagos', icon: 'credit-card', titulo: 'Pagos y Seguridad',
    items: [
      { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos tarjetas de crédito y débito Visa y Mastercard. El pago se procesa a través de AZUL.' },
      { q: '¿Es seguro pagar con tarjeta?', a: 'El pago se completa en la plataforma de AZUL. La autenticación 3D Secure puede solicitarse según la tarjeta y el banco emisor.' },
      { q: '¿Cómo se procesa el pago?', a: 'ContactGo no recibe ni almacena los datos de tu tarjeta; el procesamiento se realiza a través de AZUL.' },
    ],
  },
]


function CategoryIcon({ name, className = 'h-6 w-6' }: { name: string; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const paths: Record<string, import('react').ReactNode> = {
    truck: <><path d="M3 7h11v10H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7.5" cy="18" r="1.8" /><circle cx="17.5" cy="18" r="1.8" /></>,
    refresh: <><path d="M20 7v5h-5" /><path d="M4.8 9A7.5 7.5 0 0 1 18 6l2 6" /><path d="M4 17v-5h5" /><path d="M19.2 15A7.5 7.5 0 0 1 6 18l-2-6" /></>,
    eye: <><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.8" /></>,
    droplet: <><path d="M12 3s6.5 7.1 6.5 11.4a6.5 6.5 0 0 1-13 0C5.5 10.1 12 3 12 3Z" /><path d="M9 15a3.2 3.2 0 0 0 3 2" /></>,
    alert: <><path d="M12 3 21 19H3L12 3Z" /><path d="M12 9v4" /><path d="M12 16.5h.01" /></>,
    shield: <><path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    ruler: <><path d="m4 16 12-12 4 4L8 20H4v-4Z" /><path d="m13 7 4 4M10 10l2 2M7 13l2 2" /></>,
    award: <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7" /><path d="m10 9 1.4 1.4L14.5 7" /></>,
    'credit-card': <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></>,
  }
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>{paths[name] ?? paths.shield}</svg>
}

export default function AyudaPage() {
  const allFaqs = SECCIONES.flatMap(s => s.items)

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Breadcrumb */}
      <div className="max-w-3xl mx-auto px-4 pt-4">
        <nav className="text-xs text-gray-400 flex items-center gap-1.5">
          <Link href="/" className="hover:text-primary-600">Inicio</Link>
          <span>›</span>
          <span className="text-gray-600 font-medium">Centro de Ayuda</span>
        </nav>
      </div>

      <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        {/* Header */}
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">CENTRO DE ATENCIÓN CONTACTGO</div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Centro de Ayuda</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Todo sobre envíos, uso correcto, cuidado ocular y compras en ContactGo. Encuentra respuestas claras y accede a nuestros canales de atención.</p>
          </div>
        </section>

        {/* Índice rápido */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-10">
          {SECCIONES.map(s => (
            <a key={s.id} href={`#${s.id}`}
              className="bg-white border border-[#E5EAF0] rounded-xl p-3 text-center hover:border-[#01B2B7] transition-colors">
              <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6FBFB] text-[#002455]"><CategoryIcon name={s.icon} className="h-5 w-5" /></span>
              <p className="text-[11px] font-semibold text-gray-700 leading-tight">{s.titulo}</p>
            </a>
          ))}
        </div>

        {/* Secciones */}
        <div className="grid gap-6">
          {SECCIONES.map(s => (
            <section key={s.id} id={s.id}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="px-5 py-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6FBFB] text-[#002455]"><CategoryIcon name={s.icon} /></span>
                  <h2 className="font-black text-gray-900 text-xl">{s.titulo}</h2>
                  <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F3F5F8] text-[#002455]">
                    {s.items.length} preguntas
                  </span>
                </div>
                <div className="bg-white divide-y divide-gray-100">
                  {s.items.map((item, i) => (
                    <details key={i} className="group px-5 py-4">
                      <summary className="flex items-start justify-between gap-3 cursor-pointer list-none">
                        <p className="font-semibold text-gray-900 text-sm leading-snug">{item.q}</p>
                        <span className="shrink-0 w-5 h-5 rounded-full bg-gray-100 group-open:bg-[#E6FBFB] flex items-center justify-center text-xs text-gray-500 group-open:text-primary-600 transition-colors mt-0.5">
                          <svg className="w-3 h-3 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </summary>
                      <p className="mt-3 text-sm text-gray-600 leading-relaxed">{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* CTA WhatsApp */}
        <div className="mt-10 bg-[#E6FBFB] border border-[#CCF7F8] rounded-2xl p-6 text-center">
          <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6FBFB] text-[#002455]"><CategoryIcon name="shield" /></span>
          <h3 className="font-black text-gray-900 text-lg mb-1">¿No encontraste tu respuesta?</h3>
          <p className="text-gray-500 text-sm mb-4">Lunes a viernes · 9:00 a. m. – 9:00 p. m. · Sábados · 9:00 a. m. – 6:00 p. m. · Domingos cerrado</p>
          <a href="https://wa.me/18096942268?text=Hola%20ContactGo%2C%20tengo%20una%20pregunta"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#01B2B7] hover:bg-[#018E92] text-white font-bold px-6 py-3 rounded-xl transition-colors">
            Escribir por WhatsApp
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 justify-center text-sm">
          <Link href="/seguridad" className="text-gray-500 hover:text-primary-600 underline">Seguridad de pagos</Link>
          <span className="text-gray-300">·</span>
          <Link href="/terminos" className="text-gray-500 hover:text-primary-600 underline">Términos</Link>
          <span className="text-gray-300">·</span>
          <Link href="/garantias" className="text-gray-500 hover:text-primary-600 underline">Garantías</Link>
          <span className="text-gray-300">·</span>
          <Link href="/reclamaciones" className="text-gray-500 hover:text-primary-600 underline">Reclamaciones</Link>
          <span className="text-gray-300">·</span>
          <Link href="/privacidad" className="text-gray-500 hover:text-primary-600 underline">Privacidad</Link>
          <span className="text-gray-300">·</span>
          <Link href="/blog" className="text-gray-500 hover:text-primary-600 underline">Blog de lentes</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
