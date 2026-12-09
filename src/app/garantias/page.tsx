import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política Integral de Garantías | ContactGo',
  description: 'Cómo reportar productos defectuosos, daños, faltantes o errores en pedidos de ContactGo.',
  alternates: { canonical: 'https://www.contactgo.net/garantias' },
}

export default function GarantiasPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">PROTECCIÓN AL CONSUMIDOR</div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Política Integral de Garantías</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Conoce cómo reportar defectos, daños, faltantes o errores y qué soluciones pueden corresponder en cada caso.</p>
            <p className="mt-5 text-xs font-medium text-blue-100/80">Última actualización: 9 de diciembre de 2026</p>
            <Link href="/" className="mt-5 inline-flex text-sm font-semibold text-[#42D6D2] hover:text-white">← Volver al inicio</Link>
          </div>
        </section>
        <div className="cg-legal-content grid gap-4">

          <p>ContactGo revisará las incidencias relacionadas con la calidad, integridad y correspondencia de los productos entregados. Esta política complementa la garantía legal y los derechos del consumidor; no los sustituye ni limita.</p>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">1. Casos cubiertos</h2><ul className="list-disc list-inside space-y-2 text-sm">
            <li>Producto distinto al indicado en la confirmación del pedido.</li><li>Producto incompleto, faltante o con daño atribuible al despacho o transporte.</li><li>Empaque de fábrica comprometido o sello roto antes de la entrega.</li><li>Defecto de fabricación verificable, como rotura, deformación o anomalía no causada por uso o manipulación inadecuados.</li><li>Producto vencido o con información de lote o vencimiento que no corresponda a lo ofrecido o a los requisitos aplicables.</li>
          </ul></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">2. Qué hacer al detectar una incidencia</h2><p>Deja de usar el producto si existe sospecha de defecto, contaminación, daño o falta de integridad. Conserva caja, blíster, frasco, etiquetas, lote, fecha de vencimiento y comprobante. Escríbenos con el número de pedido, descripción y fotografías claras. No deseches ni devuelvas el artículo sin recibir instrucciones, salvo que exista una indicación sanitaria o de seguridad que requiera actuar de inmediato.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">3. Revisión y solución</h2><p>Evaluaremos la información, podremos solicitar evidencia adicional y, cuando sea necesario, coordinar la inspección o devolución del producto. Según el caso y la normativa aplicable, la solución podrá consistir en reposición, cambio, devolución del importe u otra medida legalmente adecuada. No se exigirá aceptar un crédito de tienda como sustituto de un reembolso cuando la ley reconozca este último.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">4. Productos abiertos y seguridad ocular</h2><p>Por seguridad sanitaria, los productos abiertos o usados no se vuelven a poner a la venta. Sin embargo, que un producto haya sido abierto no descarta automáticamente una reclamación por defecto, contaminación, error de preparación o falta de conformidad. La evaluación dependerá de la incidencia y de las reglas sanitarias aplicables.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">5. Situaciones que requieren evaluación</h2><p>El desgaste normal, uso contrario a las instrucciones del fabricante, almacenamiento inadecuado después de la entrega, daño causado por el usuario o parámetros proporcionados incorrectamente por el comprador pueden afectar la procedencia de una garantía. Cada caso se revisará con evidencia y sin excluir derechos legales.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">6. Plazo para reportar</h2><p>Recomendamos reportar daños visibles o faltantes tan pronto se reciba el paquete y comunicar cualquier anomalía apenas se detecte. Esta recomendación facilita la investigación y no debe interpretarse como plazo de caducidad ni renuncia a garantías o acciones reconocidas por la legislación.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">7. Costos de gestión</h2><p>Cuando la incidencia sea atribuible a ContactGo o al transporte coordinado por ContactGo, no trasladaremos al cliente costos de envío o revisión que legalmente no le correspondan. Si se trata de un cambio voluntario sin defecto o incumplimiento, se aplicará la Política de Devoluciones.</p></section>
          <section><h2 className="font-bold text-gray-900 text-xl mb-3">8. Contacto</h2><p>Correo: <a className="text-primary-700 underline" href="mailto:info@contactgo.net">info@contactgo.net</a>. WhatsApp: <a className="text-primary-700 underline" href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer">(809) 694-2268</a>. Consulta el <Link href="/reclamaciones" className="text-primary-700 underline">Procedimiento Formal de Reclamaciones</Link>.</p></section>
        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
