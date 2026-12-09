import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aviso Legal — ContactGo',
  description: 'Información de identificación comercial, contacto y operación del sitio ContactGo.',
  alternates: { canonical: 'https://www.contactgo.net/aviso-legal' },
}

export default function AvisoLegalPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14 cg-secondary-page">
        <section className="cg-page-hero mb-10">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">CONTACTGO</div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Aviso Legal</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100 md:text-base">Información comercial, canales de contacto y datos generales sobre el funcionamiento de este sitio web.</p>
            <p className="mt-5 text-xs font-medium text-blue-100/80">Última actualización: 9 de diciembre de 2026</p>
            <Link href="/" className="mt-5 inline-flex text-sm font-semibold text-[#42D6D2] hover:text-white">← Volver al inicio</Link>
          </div>
        </section>
        <div className="cg-legal-content grid gap-4">

          <section><h2 className="font-bold text-gray-900 text-base mb-2">1. Identificación comercial</h2>
            <p>Este sitio web, disponible en https://www.contactgo.net, opera bajo el nombre comercial ContactGo, registrado ante la Oficina Nacional de la Propiedad Industrial (ONAPI), registro núm. 944205. El nombre comercial identifica la actividad y no sustituye la identificación de la persona física o jurídica titular ni sus datos fiscales, que deben constar en los documentos correspondientes una vez verificados.</p>
          </section>
          <section><h2 className="font-bold text-gray-900 text-base mb-2">2. Domicilio comercial y contacto</h2>
            <p>Dirección comercial publicada: Av. Winston Churchill No. 95, Torre Empresarial Blue Mall, Piso 23, Ensanche Piantini, Santo Domingo, República Dominicana. Correo: <a className="text-primary-600 underline" href="mailto:info@contactgo.net">info@contactgo.net</a>. WhatsApp: <a className="text-primary-600 underline" href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer">(809) 694-2268</a>.</p>
          </section>
          <section><h2 className="font-bold text-gray-900 text-base mb-2">3. Naturaleza del servicio</h2>
            <p>ContactGo es un canal de comercio electrónico especializado en lentes de contacto y productos relacionados. La información comercial y educativa del sitio no sustituye la evaluación, diagnóstico ni indicación de un profesional de la salud visual.</p>
          </section>
          <section><h2 className="font-bold text-gray-900 text-base mb-2">4. Propiedad intelectual</h2>
            <p>Los contenidos propios del sitio están protegidos por las normas aplicables. Las marcas de fabricantes pertenecen a sus respectivos titulares y se utilizan para identificar los productos ofrecidos.</p>
          </section>
          <section><h2 className="font-bold text-gray-900 text-base mb-2">5. Documentos relacionados</h2>
            <p>Consulta nuestros <Link className="text-primary-600 underline" href="/terminos">Términos y Condiciones</Link>, <Link className="text-primary-600 underline" href="/privacidad">Política de Privacidad</Link>, <Link className="text-primary-600 underline" href="/devoluciones">Devoluciones</Link>, <Link className="text-primary-600 underline" href="/garantias">Garantías</Link> y <Link className="text-primary-600 underline" href="/reclamaciones">Reclamaciones</Link>.</p>
          </section>
        </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
