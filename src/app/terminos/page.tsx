import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Términos y Condiciones de Compra | ContactGo',
  description: 'Condiciones de uso, compra, pago, entrega, cancelaciones, garantías y reclamaciones de ContactGo en República Dominicana.',
  alternates: { canonical: 'https://www.contactgo.net/terminos' },
}

const sections = [
  { title: '1. Identificación y alcance', body: 'ContactGo es el nombre comercial utilizado para operar este sitio de comercio electrónico, registrado ante ONAPI bajo el núm. 944205. El sitio ofrece lentes de contacto y productos relacionados en República Dominicana. Los datos de identificación fiscal y societaria del titular se incorporarán a los documentos comerciales una vez verificados. Contacto: info@contactgo.net, WhatsApp (809) 694-2268. Domicilio comercial publicado: Av. Winston Churchill No. 95, Torre Empresarial Blue Mall, Piso 23, Ensanche Piantini, Santo Domingo, República Dominicana.' },
  { title: '2. Aceptación y contratación electrónica', body: 'Al navegar aceptas las reglas de uso del sitio. Al realizar una compra, el cliente debe revisar el producto, parámetros, cantidad, precio, costo de entrega y datos de envío antes de confirmar. La orden queda sujeta a validación de disponibilidad y confirmación del pago. La constancia electrónica del pedido no sustituye los comprobantes fiscales que legalmente correspondan.' },
  { title: '3. Productos, recetas y disponibilidad', body: 'Las fichas describen las características y parámetros disponibles según la información del fabricante. El cliente debe proporcionar una prescripción vigente y adecuada para lentes de contacto cuando el producto lo requiera. Una receta de gafas no necesariamente equivale a una receta de lentes de contacto. Las herramientas informativas del sitio no diagnostican ni sustituyen la evaluación de un profesional de la salud visual. ContactGo podrá contactar al cliente para aclarar datos incompatibles antes de procesar el pedido.' },
  { title: '4. Precios y promociones', body: 'Los precios se expresan en pesos dominicanos (RD$). El precio, descuentos aplicables, costo de envío y total a pagar se mostrarán antes de confirmar la compra. Las promociones indican sus condiciones y vigencia. Si se detecta un error manifiesto de precio antes de aceptar la orden, ContactGo contactará al cliente para confirmar si desea continuar al precio correcto o cancelar y recibir el reembolso que corresponda.' },
  { title: '5. Medios de pago', body: 'Los pagos con tarjeta se procesan mediante la pasarela AZUL. ContactGo no solicita por WhatsApp ni almacena el número completo, código de seguridad o contraseña de la tarjeta. La compra se considera pagada cuando la pasarela confirma la transacción. Cualquier reembolso aprobado se tramitará conforme a la política de devoluciones y a los procedimientos del emisor.' },
  { title: '6. Envíos y entrega', body: 'La tarifa publicada es RD$250 para Santo Domingo y Gran Santo Domingo y RD$350 para el interior del país. Las compras desde RD$8,000 califican para envío gratuito conforme a las condiciones mostradas en el checkout. Tiempos estimados: esféricos, 24–48 horas en Santo Domingo y 24–72 horas en el interior; color, 24–48 horas según disponibilidad; multifocales, 1–5 días; tóricos, 25–45 días por solicitud especial; soluciones y gotas disponibles, 24–48 horas. Los pedidos confirmados después de las 3:00 p. m., fines de semana o feriados pueden comenzar a procesarse el siguiente día laborable. El plazo estimado se confirma según producto, destino y disponibilidad. Cualquier variación relevante será comunicada al cliente.' },
  { title: '7. Cancelaciones, devoluciones y reembolsos', body: 'Las solicitudes se rigen por la Política de Devoluciones publicada en /devoluciones. Los productos abiertos o usados pueden estar excluidos de devoluciones por cambio de opinión por razones de higiene y seguridad, pero esta condición no elimina derechos por defectos, errores de preparación, producto distinto al comprado o incumplimiento legal. Para productos especiales o tóricos puede solicitarse cancelación dentro de 48 horas; después se revisará el estado real del pedido y cualquier costo externo justificable, sin renuncia a derechos irrenunciables.' },
  { title: '8. Garantías y reclamaciones', body: 'Los defectos, daños, faltantes, errores de producto y demás incidencias se tramitan conforme a la Política Integral de Garantías (/garantias) y al Procedimiento de Reclamaciones (/reclamaciones). El cliente debe conservar el producto, empaque y comprobante para facilitar la evaluación. Los plazos de aviso operativo no restringen derechos reconocidos por la ley.' },
  { title: '9. Uso seguro y responsabilidad', body: 'Los lentes de contacto requieren adaptación, higiene y seguimiento profesional. Suspende el uso y consulta a un profesional de salud visual ante dolor, enrojecimiento importante, secreción, sensibilidad intensa a la luz o cambios repentinos de visión. ContactGo no reemplaza al profesional sanitario. Nada en estos términos excluye responsabilidades que legalmente correspondan al proveedor por sus propios actos, productos o incumplimientos.' },
  { title: '10. Propiedad intelectual y marcas', body: 'Los contenidos propios del sitio están protegidos por las normas aplicables. Las marcas y nombres de fabricantes pertenecen a sus respectivos titulares y se utilizan para identificar los productos.' },
  { title: '11. Privacidad y cookies', body: 'El tratamiento de datos se describe en la Política de Privacidad (/privacidad) y las preferencias de cookies pueden gestionarse desde el control disponible en el sitio.' },
  { title: '12. Ley aplicable y solución de controversias', body: 'Estos términos se interpretan conforme a las leyes de la República Dominicana, incluyendo las normas de protección al consumidor y comercio electrónico que resulten aplicables. El consumidor conserva el derecho de acudir a ProConsumidor y a las autoridades o tribunales competentes.' },
  { title: '13. Cambios de los términos', body: 'Las modificaciones se publicarán con su fecha de actualización. No se aplicarán retroactivamente para reducir derechos ya adquiridos ni alterarán las condiciones de una orden confirmada, salvo obligación legal o acuerdo válido con el consumidor.' },
]

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">INFORMACIÓN LEGAL</div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Términos y Condiciones</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Reglas de uso del sitio y condiciones aplicables a pedidos, pagos, entregas, cancelaciones y atención al cliente.</p>
            <p className="mt-5 text-xs font-medium text-blue-100/80">Última actualización: 9 de diciembre de 2026</p>
            <Link href="/" className="mt-5 inline-flex text-sm font-semibold text-[#42D6D2] hover:text-white">← Volver al inicio</Link>
          </div>
        </section>
        <div className="cg-legal-content grid gap-4">

          {sections.map(section => <section key={section.title} className="border-b border-gray-100 pb-6"><h2 className="font-bold text-gray-900 text-base mb-2">{section.title}</h2><p className="text-gray-600 text-sm leading-relaxed">{section.body}</p></section>)}
        </div>
        <div className="mt-10 rounded-2xl bg-gray-50 p-5 text-sm text-gray-600">
          <p>Documentos relacionados: <Link className="text-primary-700 underline" href="/envios-y-entregas">Envíos</Link> · <Link className="text-primary-700 underline" href="/devoluciones">Devoluciones</Link> · <Link className="text-primary-700 underline" href="/garantias">Garantías</Link> · <Link className="text-primary-700 underline" href="/reclamaciones">Reclamaciones</Link> · <Link className="text-primary-700 underline" href="/privacidad">Privacidad</Link>.</p>
          <p className="mt-2">Consultas: <a className="text-primary-700 underline" href="mailto:info@contactgo.net">info@contactgo.net</a> · <a className="text-primary-700 underline" href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer">(809) 694-2268</a>.</p>
        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
