import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Devoluciones y Garantías | ContactGo RD',
  description: 'Política de devoluciones y garantías de ContactGo. a través de canales de distribución autorizados con respaldo de marca.',
  alternates: { canonical: 'https://www.contactgo.net/ayuda/devoluciones' },
  openGraph: {
    title: 'Devoluciones y Garantías | ContactGo RD',
    description: 'Política de devoluciones y garantías de ContactGo. a través de canales de distribución autorizados con respaldo de marca.',
    url: 'https://www.contactgo.net/ayuda/devoluciones',
    locale: 'es_DO',
    siteName: 'ContactGo',
  },
}

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export default function DevolucionesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="max-w-3xl mx-auto px-4 py-12 pb-24">
        <div className="mb-10">
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">Devoluciones y Garantía</h1>
          <p className="text-gray-500">Conoce nuestra política de devoluciones y garantía de productos.</p>
        </div>
        <div className="space-y-6">
          {[
            { title: '✅ ¿Cuándo puedo devolver un producto?', body: 'Aceptamos devoluciones dentro de los 7 días posteriores a la entrega, siempre que la caja esté completamente sellada, sin abrir y en su empaque original. Si la caja fue abierta —aunque sea parcialmente— la devolución no procede por normas de higiene y salud.' },
            { title: '🔶 Lentes tóricos: política especial de 48 horas', body: 'Los lentes tóricos (para astigmatismo) se solicitan a proveedor bajo tu graduación específica y no forman parte del inventario estándar. Cuentas con 48 horas desde la confirmación de tu orden para cancelarla y recibir reembolso completo. Después de ese plazo, la orden no admite cancelación ni devolución, aun cuando la caja llegue sellada.' },
            { title: '❌ ¿Qué productos NO son devolvibles?', body: 'No aceptamos devoluciones de: (1) cualquier caja de lentes de contacto o solución que haya sido abierta, ni siquiera parcialmente; (2) lentes tóricos cuya orden supere las 48 horas de cancelación; (3) productos con graduación incorrecta indicada por el cliente al momento del pedido.' },
            { title: '📦 ¿Cómo hago una devolución?', body: 'Contáctanos por WhatsApp al 809-694-2268 dentro del plazo (7 días para productos regulares, 48 horas para tóricos) con tu número de pedido y foto del producto. Coordinamos la devolución sin costo adicional.' },
            { title: '💰 ¿Cómo recibo mi reembolso?', body: 'El reembolso se procesa por el mismo método de pago original dentro de 3 a 5 días hábiles tras recibir el producto devuelto y verificar su estado.' },
            { title: '🔄 ¿Puedo cambiar por otro producto?', body: 'Sí, siempre que el producto cumpla las mismas condiciones de devolución (caja sellada, dentro de plazo). Si prefieres un cambio en lugar de reembolso, lo gestionamos sin costo adicional de envío.' },
            { title: '⚠️ Producto dañado o incorrecto', body: 'Si recibiste un producto dañado o diferente al pedido, contáctanos inmediatamente. Lo reemplazamos sin ningún costo para ti.' },
            { title: '🛡️ Garantía de autenticidad', body: 'Trabajamos con marcas reconocidas y canales de distribución autorizados. Garantizamos que los productos se entregan sellados y en su empaque original.' },
          ].map(({ title, body }) => (
            <div key={title} className="border border-gray-100 rounded-2xl p-5">
              <p className="font-semibold text-gray-900 text-sm mb-2">{title}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 bg-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
          <p className="font-semibold text-gray-900 mb-1">¿Necesitas iniciar una devolución?</p>
          <p className="text-gray-500 text-sm mb-4">Escríbenos por WhatsApp y te ayudamos de inmediato.</p>
          <a href="https://wa.me/18096942268" target="_blank"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
            💬 Contactar por WhatsApp
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
