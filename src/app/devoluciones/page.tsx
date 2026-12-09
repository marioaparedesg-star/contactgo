import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Devoluciones y Cancelaciones | ContactGo',
  description: 'Condiciones claras para solicitar devoluciones, cambios, cancelaciones y reembolsos de pedidos ContactGo en República Dominicana.',
  alternates: { canonical: 'https://www.contactgo.net/devoluciones' },
}

export default function DevolucionesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">POLÍTICAS DE COMPRA</div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Política de Devoluciones, Cambios y Cancelaciones</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Gestionamos cambios, cancelaciones y devoluciones con criterios claros, cuidando la seguridad de los productos y los derechos del consumidor.</p>
            <p className="mt-5 text-xs font-medium text-blue-100/80">Última actualización: 9 de diciembre de 2026</p>
            <Link href="/" className="mt-5 inline-flex text-sm font-semibold text-[#42D6D2] hover:text-white">← Volver al inicio</Link>
          </div>
        </section>
        <div className="cg-legal-content grid gap-4">

          <section className="rounded-2xl border border-[#D8E1EE] bg-[#F7F9FC] p-5">
            <h2 className="font-bold text-[#002455] text-lg mb-2">Regla principal</h2>
            <p className="text-sm">La higiene y la seguridad de los productos para los ojos requieren controles especiales. Las condiciones de empaque cerrado que se indican aquí aplican a devoluciones por decisión o error del comprador; <strong>no eliminan los derechos que correspondan cuando exista un defecto, producto equivocado, daño de transporte, incumplimiento de lo ofrecido o cualquier otro supuesto protegido por la legislación de consumo.</strong></p>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">1. Solicitudes por cambio de opinión</h2>
            <p>El cliente puede solicitar la devolución de un producto regular dentro de los siete (7) días calendario siguientes a su recepción. Para que proceda por cambio de opinión, el producto debe permanecer sin uso, con todos sus sellos y empaques de seguridad intactos, completo y acompañado del comprobante de compra. La aprobación se confirma después de revisar el producto.</p>
            <p className="mt-2">Por tratarse de productos de uso ocular, no se aceptan devoluciones por cambio de opinión de lentes de contacto, soluciones o gotas cuando el sello de seguridad, blíster o empaque primario haya sido abierto, manipulado o usado, salvo que la solicitud se fundamente en un defecto, error de preparación, producto distinto al comprado o un derecho reconocido por la normativa aplicable.</p>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">2. Productos especiales y lentes tóricos</h2>
            <p>Los lentes tóricos y otros productos solicitados o fabricados bajo parámetros individuales requieren una gestión especial y pueden tener un plazo estimado de 25 a 45 días. El cliente puede solicitar la cancelación dentro de las primeras 48 horas desde la confirmación del pedido. Después de ese período, ContactGo verificará el estado real de la solicitud al proveedor o fabricante y comunicará las alternativas y cualquier costo externo efectivamente incurrido y justificable antes de ejecutar una cancelación.</p>
            <p className="mt-2">Este procedimiento no constituye una renuncia anticipada a derechos legales ni impide reclamar por producto defectuoso, incorrecto, no conforme con la orden o por incumplimiento atribuible a ContactGo.</p>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">3. Producto incorrecto, incompleto, dañado o defectuoso</h2>
            <p>Si recibes un artículo distinto al solicitado, incompleto, con daños visibles de transporte o con un posible defecto, comunícate con nosotros tan pronto lo detectes. Conserva el producto, sus empaques y el comprobante; no lo uses si existe una duda razonable sobre su integridad o seguridad. La revisión se tramitará conforme a la Política Integral de Garantías y a los derechos que correspondan al consumidor.</p>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">4. Cómo solicitar una devolución o cancelación</h2>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Escribe a <a className="text-primary-700 underline" href="mailto:info@contactgo.net">info@contactgo.net</a> o al WhatsApp <a className="text-primary-700 underline" href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer">(809) 694-2268</a>.</li>
              <li>Indica tu nombre, número de pedido, artículo, fecha de recepción y motivo de la solicitud.</li>
              <li>Adjunta fotografías del empaque y del producto cuando sea pertinente. No envíes datos completos de tarjetas ni contraseñas.</li>
              <li>Espera las instrucciones de revisión y, si corresponde, la autorización y dirección de devolución. No envíes artículos sin coordinación previa.</li>
              <li>Te comunicaremos el resultado, la solución aplicable y los pasos siguientes.</li>
            </ol>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">5. Costos de devolución</h2>
            <p>Cuando la devolución se deba a un cambio de opinión y sea elegible, el cliente asumirá el costo razonable del envío de retorno. Si la causa es un error de ContactGo, un producto incorrecto, un defecto confirmado o un daño atribuible al transporte contratado por nosotros, ContactGo coordinará la solución sin trasladar al cliente los costos que legalmente no le correspondan.</p>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">6. Reembolsos</h2>
            <p>Cuando corresponda un reembolso, se realizará preferentemente por el mismo medio de pago utilizado en la compra. ContactGo gestionará la instrucción de reembolso una vez aprobada la solicitud; el tiempo de reflejo en la cuenta dependerá también del banco o emisor de la tarjeta. Como referencia operativa, la gestión interna se realiza normalmente en 3 a 5 días hábiles, sin que ello reduzca plazos o derechos legales aplicables.</p>
          </section>
          <section>
            <h2 className="font-bold text-gray-900 text-xl mb-3">7. Cambios</h2>
            <p>Los cambios están sujetos a disponibilidad, verificación del estado del producto y a las reglas sanitarias aplicables. Si el cambio se origina en un error de preparación o producto defectuoso, se aplicará la solución correspondiente sin costo indebido para el consumidor.</p>
          </section>
          <section className="rounded-2xl bg-gray-50 p-5 text-sm text-gray-600">
            <p>Esta política se interpreta junto con nuestros <Link href="/garantias" className="text-primary-700 underline font-semibold">Términos de Garantía</Link>, <Link href="/reclamaciones" className="text-primary-700 underline font-semibold">Procedimiento de Reclamaciones</Link> y <Link href="/terminos" className="text-primary-700 underline font-semibold">Términos y Condiciones</Link>. Ninguna disposición limita los derechos irrenunciables reconocidos por la legislación dominicana de protección al consumidor.</p>
          </section>
        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
