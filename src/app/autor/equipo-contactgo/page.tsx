export const revalidate = 86400

import type { Metadata } from 'next'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Equipo editorial ContactGo — Información sobre lentes de contacto',
  description: 'Conoce cómo ContactGo prepara, documenta y actualiza su contenido informativo sobre lentes de contacto.',
  alternates: { canonical: 'https://www.contactgo.net/autor/equipo-contactgo' },
}

export default function AutorPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="max-w-2xl mx-auto px-4 py-12 pb-24">
        <div className="mb-6">
          <Link href="/blog" className="text-sm text-primary-600 font-semibold">← Blog</Link>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-[#01B2B7] flex items-center justify-center shrink-0">
            <span className="text-white font-black text-2xl">CG</span>
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-gray-900">Equipo editorial ContactGo</h1>
            <p className="text-gray-500 text-sm mt-1">Contenido informativo sobre lentes de contacto · República Dominicana</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>El contenido informativo de ContactGo es preparado por nuestro equipo editorial para ayudar a los clientes a comprender los tipos de lentes de contacto, sus características y los aspectos que deben conversar con su profesional de salud visual. Esta página identifica a la organización responsable del contenido; no representa a una persona ni atribuye credenciales profesionales a un equipo editorial.</p>

          <p>Al desarrollar contenidos de salud visual, priorizamos documentación de fabricantes, organismos profesionales y fuentes regulatorias. La información específica de cada artículo debe distinguir entre datos del fabricante, orientación general y valoración clínica.</p>

          <div className="bg-[#E6FBFB] border border-primary-100 rounded-2xl p-5 mt-6">
            <h2 className="font-bold text-primary-900 mb-3">Proceso editorial</h2>
            <ol className="space-y-2 text-sm text-primary-800 list-decimal list-inside">
              <li>Investigación basada en evidencia científica actualizada</li>
              <li>Redacción y revisión editorial</li>
              <li>Identificación expresa de un profesional y sus credenciales cuando exista una revisión clínica documentada</li>
              <li>Actualización cuando cambien los datos de producto o las fuentes de referencia</li>
            </ol>
          </div>

          <div className="bg-[#F7F9FC] border border-[#D8E1EE] rounded-2xl p-5 mt-4 text-sm text-[#002455]">
            <strong> Aviso importante:</strong> Todo el contenido de ContactGo es informativo y no sustituye la consulta con un profesional óptico u oftalmólogo. Los lentes de contacto son productos sanitarios que requieren prescripción vigente de un profesional certificado.
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-8">
          <h2 className="font-bold text-gray-900 mb-4">Artículos informativos de ContactGo</h2>
          <div className="grid gap-3">
            {[
              ['Cómo leer tu receta óptica', '/blog/como-leer-receta-optica-rd'],
              ['Lentes esféricos vs tóricos: ¿cuál necesito?', '/blog/tipos-de-lentes-de-contacto'],
              ['Lentes de contacto para astigmatismo en RD', '/blog/lentes-de-contacto-para-astigmatismo-rd'],
              ['Biofinity vs ACUVUE: comparación completa', '/blog/biofinity-vs-acuvue-comparacion'],
            ].map(([title, href]) => (
              <Link key={href} href={href}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <span className="text-sm font-semibold text-gray-900">{title}</span>
                <span className="ml-auto text-primary-600 text-sm">→</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
