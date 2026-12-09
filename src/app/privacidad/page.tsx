import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidad y Datos Personales | ContactGo',
  description: 'Conoce qué datos utiliza ContactGo, para qué los trata, cómo se protegen y cómo ejercer tus derechos.',
  alternates: { canonical: 'https://www.contactgo.net/privacidad' },
}

const sections = [
  { title: '1. Responsable y contacto', body: 'El sitio contactgo.net opera bajo el nombre comercial ContactGo (ONAPI núm. 944205). La identificación del titular fiscal o societario se publicará cuando esté verificada. Para consultas sobre privacidad: info@contactgo.net, WhatsApp (809) 694-2268. Domicilio comercial publicado: Av. Winston Churchill No. 95, Torre Empresarial Blue Mall, Piso 23, Ensanche Piantini, Santo Domingo, República Dominicana.' },
  { title: '2. Datos que podemos recopilar', body: 'Según la operación que realices, podemos tratar datos de identificación y contacto (nombre, correo, teléfono), dirección y referencias de entrega, historial y detalles de pedidos, datos de cuenta, comunicaciones de soporte, datos técnicos de navegación y preferencias de cookies. Si compras lentes graduados, podemos recibir parámetros de prescripción como esfera, cilindro, eje, adición y ojo. Estos datos se utilizan únicamente en la medida necesaria para gestionar la solicitud y el pedido.' },
  { title: '3. Datos de pago', body: 'Los pagos con tarjeta se procesan mediante AZUL. ContactGo no almacena el número completo de la tarjeta ni el código de seguridad. La pasarela puede tratar los datos necesarios para autorizar, prevenir fraude y procesar la transacción conforme a sus propios avisos y obligaciones.' },
  { title: '4. Finalidades', body: 'Utilizamos los datos para crear y administrar cuentas, procesar pedidos y pagos, validar parámetros de producto cuando corresponda, coordinar entregas, atender consultas y reclamaciones, cumplir obligaciones legales y contables, proteger la plataforma, prevenir fraude y mejorar el servicio. Las comunicaciones promocionales se enviarán cuando exista una base válida para ello y podrás solicitar dejar de recibirlas.' },
  { title: '5. Base y límites del tratamiento', body: 'El tratamiento se realiza para gestionar la solicitud o compraventa, cumplir obligaciones legales, atender intereses legítimos relacionados con seguridad y funcionamiento del servicio, o sobre la base del consentimiento cuando sea requerido, especialmente para comunicaciones promocionales y tecnologías opcionales. Puedes retirar un consentimiento cuando corresponda; esto no afecta la licitud del tratamiento previo.' },
  { title: '6. Proveedores y transferencias', body: 'Para operar el sitio podemos utilizar proveedores tecnológicos de alojamiento, base de datos, correo electrónico, analítica, medición, publicidad y procesamiento de pagos. Algunos proveedores pueden tratar información desde servidores ubicados fuera de República Dominicana. El acceso se limita a lo necesario para prestar el servicio y se sujeta a las condiciones contractuales y medidas de seguridad aplicables. La lista y ubicación efectiva de proveedores puede variar según la configuración activa del sitio; no afirmamos una certificación o mecanismo contractual específico que no haya sido verificado.' },
  { title: '7. Conservación', body: 'Conservamos los datos durante el tiempo necesario para cumplir la finalidad para la que fueron recopilados, mantener la cuenta y el historial de pedidos, atender garantías o reclamaciones, cumplir obligaciones legales y resolver controversias. Los plazos concretos dependen del tipo de dato y de la obligación aplicable; después se eliminan o se anonimizan de forma segura cuando proceda.' },
  { title: '8. Seguridad', body: 'Aplicamos medidas técnicas y organizativas razonables para proteger la información, controlar accesos y reducir riesgos de pérdida, alteración, divulgación o acceso no autorizado. Ningún sistema conectado a Internet puede garantizar seguridad absoluta. Si ocurre un incidente, se gestionará conforme a las obligaciones legales que resulten aplicables.' },
  { title: '9. Cookies y tecnologías similares', body: 'El sitio puede utilizar cookies esenciales para funciones básicas y tecnologías opcionales de analítica, rendimiento o publicidad, según la configuración y las preferencias disponibles. Puedes revisar o modificar tus preferencias mediante el control de cookies del sitio o la configuración de tu navegador. La desactivación de cookies esenciales puede afectar algunas funciones.' },
  { title: '10. Derechos y solicitudes', body: 'Puedes solicitar información sobre los datos asociados a tu cuenta, pedir corrección de datos inexactos, retirar consentimientos cuando proceda o plantear una objeción o solicitud de eliminación cuando sea legalmente posible. Escribe a info@contactgo.net desde el correo asociado a la cuenta e indica la solicitud. Podremos pedir información razonable para verificar tu identidad. Algunas informaciones deberán conservarse cuando exista una obligación legal o una necesidad legítima de defensa de reclamaciones.' },
  { title: '11. Menores de edad', body: 'La compra y gestión de productos destinados a menores debe ser realizada por su padre, madre o representante legal, con la supervisión profesional que corresponda. Si consideras que un menor ha proporcionado datos sin autorización adecuada, contáctanos para evaluar la solicitud.' },
  { title: '12. Cambios y contacto', body: 'Publicaremos cualquier actualización de esta política indicando la fecha correspondiente. Para preguntas o solicitudes relacionadas con privacidad: info@contactgo.net o WhatsApp (809) 694-2268.' },
]

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">DATOS PERSONALES</div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Política de Privacidad</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Conoce qué información tratamos, para qué la utilizamos y cómo puedes ejercer tus derechos.</p>
            <p className="mt-5 text-xs font-medium text-blue-100/80">Última actualización: 9 de diciembre de 2026</p>
            <Link href="/" className="mt-5 inline-flex text-sm font-semibold text-[#42D6D2] hover:text-white">← Volver al inicio</Link>
          </div>
        </section>
        <div className="cg-legal-content grid gap-4">

          {sections.map(section => <section key={section.title} className="border-b border-gray-100 pb-6"><h2 className="font-bold text-gray-900 text-base mb-2">{section.title}</h2><p className="text-gray-600 text-sm leading-relaxed">{section.body}</p></section>)}
        </div>
        <div className="mt-10 rounded-2xl bg-gray-50 p-5 text-sm text-gray-600">
          <p>Consulta también nuestros <Link href="/terminos" className="text-primary-700 underline">Términos y Condiciones</Link> y el <Link href="/aviso-legal" className="text-primary-700 underline">Aviso Legal</Link>.</p>
        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
