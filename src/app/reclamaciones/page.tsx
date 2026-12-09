import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Procedimiento de Reclamaciones | ContactGo',
  description: 'Canales y pasos para presentar, documentar y dar seguimiento a una reclamación de compra en ContactGo.',
  alternates: { canonical: 'https://www.contactgo.net/reclamaciones' },
}

export default function ReclamacionesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">ATENCIÓN AL CLIENTE</div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Procedimiento Formal de Reclamaciones</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Un proceso claro para presentar tu caso, aportar evidencias y recibir seguimiento de ContactGo.</p>
            <p className="mt-5 text-xs font-medium text-blue-100/80">Última actualización: 9 de diciembre de 2026</p>
            <Link href="/" className="mt-5 inline-flex text-sm font-semibold text-[#42D6D2] hover:text-white">← Volver al inicio</Link>
          </div>
        </section>
        <div className="cg-legal-content grid gap-4">

          <p>Este procedimiento permite registrar y dar seguimiento a incidencias relacionadas con pedidos, pagos, entrega, productos, garantías, devoluciones o atención recibida.</p>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">1. Canales para presentar una reclamación</h2><ul className="list-disc list-inside space-y-2 text-sm"><li>Correo: <a className="text-primary-700 underline" href="mailto:info@contactgo.net">info@contactgo.net</a>.</li><li>WhatsApp: <a className="text-primary-700 underline" href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer">(809) 694-2268</a>.</li></ul><p className="mt-2 text-sm">Escribe “RECLAMACIÓN” en el asunto del correo o al inicio del mensaje para facilitar su identificación.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">2. Información necesaria</h2><p>Incluye nombre, número de pedido (si existe), teléfono o correo, fecha de compra o recepción, producto relacionado, descripción de lo ocurrido y solución solicitada. Adjunta fotos, comprobante o capturas cuando ayuden a documentar el caso. Nunca envíes contraseñas, códigos de seguridad ni el número completo de tu tarjeta.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">3. Registro y seguimiento</h2><p>Identificaremos la comunicación como reclamación, confirmaremos su recepción por el mismo canal y podremos solicitar información adicional. Conserva el mensaje y cualquier referencia de seguimiento que te facilitemos. Si el producto puede ser inseguro, suspende su uso y comunícalo expresamente.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">4. Evaluación y respuesta</h2><p>Revisaremos el pedido, la información aportada y, cuando corresponda, las evidencias del producto y del transporte. Te comunicaremos el resultado y la solución propuesta. Si se requiere información del fabricante, transportista, banco o proveedor de pago, te mantendremos informado sobre el estado del caso. Los tiempos pueden variar según la complejidad y la respuesta de terceros; esto no limita plazos ni derechos legales del consumidor.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">5. Soluciones posibles</h2><p>Según los hechos y la normativa aplicable, la solución puede incluir corrección de la entrega, reposición, cambio, cancelación, reembolso u otra medida pertinente. La propuesta se comunicará antes de cerrar el caso.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">6. Escalamiento externo</h2><p>Si no estás conforme con la respuesta o consideras que tus derechos no han sido respetados, puedes acudir a ProConsumidor o a las autoridades competentes de la República Dominicana. Presentar una reclamación a ContactGo no te obliga a renunciar a esos mecanismos.</p></section>
          <section className="rounded-2xl bg-[#F7F9FC] border border-[#D8E1EE] p-5"><h2 className="font-bold text-[#002455] text-lg mb-2">Enviar una reclamación</h2><p className="text-sm mb-4">Incluye los datos indicados en este procedimiento y selecciona el canal que prefieras.</p><div className="flex flex-col sm:flex-row gap-3"><a className="inline-flex justify-center rounded-xl bg-[#002455] px-5 py-3 text-sm font-semibold text-white" href="mailto:info@contactgo.net?subject=RECLAMACI%C3%93N%20-%20ContactGo">Enviar por correo</a><a className="inline-flex justify-center rounded-xl bg-[#01B2B7] px-5 py-3 text-sm font-semibold text-white" href="https://wa.me/18096942268?text=RECLAMACI%C3%93N%3A%20Hola%20ContactGo%2C%20deseo%20presentar%20una%20reclamaci%C3%B3n.">Enviar por WhatsApp</a></div></section>
        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
