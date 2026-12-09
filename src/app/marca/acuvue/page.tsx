export const revalidate = 3600

import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata = {
  title: 'Lentes ACUVUE en República Dominicana | ContactGo',
  description: 'Lentes ACUVUE® en República Dominicana. OASYS, 1-DAY MOIST y Multifocal. Entrega según tipo de lente y destino, a través de canales de distribución autorizados.',
  alternates: { canonical: 'https://www.contactgo.net/marca/acuvue' },
  openGraph: {
    title: 'Lentes ACUVUE en RD | ContactGo',
    description: 'Encuentra lentes de contacto ACUVUE® en República Dominicana. Consulta modelos, disponibilidad y opciones de entrega en ContactGo.',
    url: 'https://www.contactgo.net/marca/acuvue',
    locale: 'es_DO',
    siteName: 'ContactGo',
    type: 'website',
  },
}

export default async function AcuvuePage() {
  const sb = await createServerSupabaseClient()
  const { data: productos } = await sb.from('products').select('*').eq('marca', 'ACUVUE').order('tipo')
  const TIPO: Record<string,string> = {esferico:'Esférico',torico:'Tórico',multifocal:'Multifocal',color:'Color'}
  return (
    <>
      <Navbar />
      <main className="pb-20">
        <section className="bg-[#F7F9FC] text-white py-14 px-4 text-center">
          <p className="text-primary-200 text-sm font-semibold uppercase tracking-wide mb-2">Marca oficial</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">Lentes ACUVUE en RD</h1>
          <p className="text-primary-100 max-w-xl mx-auto">La marca #1 de lentes de contacto del mundo. Tecnología HYDRACLEAR y BLINK STABILIZED para máxima comodidad.</p>
        </section>
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Productos ACUVUE disponibles</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(productos??[]).map((p:any) => (
              <Link key={p.id} href={`/producto/${(p as any).slug || p.id}`} className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-shadow">
                {p.imagen_url && <div className="aspect-square mb-3 flex items-center justify-center"><Image src={p.imagen_url} unoptimized alt={p.nombre} width={120} height={120} className="object-contain" /></div>}
                <span className="text-xs font-semibold text-primary-600 bg-[#E6FBFB] px-2 py-0.5 rounded-full">{TIPO[p.tipo]??p.tipo}</span>
                <p className="font-semibold text-gray-900 text-sm mt-2 leading-tight">{p.nombre}</p>
                <p className="font-bold text-gray-900 mt-1">RD${p.precio?.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="bg-[#E6FBFB] border-y border-primary-100 py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-4">¿Por qué elegir ACUVUE?</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {t:'Tecnología HYDRACLEAR®',d:'Hidratación superior durante todo el día, incluso con pantallas.'},
                {t:'UV Protection',d:'Los únicos lentes de contacto con protección UV clase 1 y clase 2.'},
                {t:'BLINK STABILIZED®',d:'Diseño que se estabiliza con cada parpadeo para visión nítida y estable.'},
                {t:'Disponibles en RD',d:'Entrega estimada: esféricos, 24 a 72 horas; multifocales, 1 a 5 días; tóricos: elaboración de 25 a 45 días.'},
              ].map((item,i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-primary-100">
                  <p className="font-bold text-gray-900 text-sm mb-1">{item.t}</p>
                  <p className="text-gray-500 text-sm">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Brand Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Brand",
        "name": "ACUVUE",
        "url": "https://www.acuvue.com",
        "manufacturer": {
          "@type": "Organization",
          "name": "Johnson & Johnson Vision",
          "url": "https://www.acuvue.com"
        },
        "isRelatedTo": {
          "@type": "Store",
          "name": "ContactGo",
          "url": "https://www.contactgo.net"
        }
      })}} />
      </main>
      <Footer />
    </>
  )
}
