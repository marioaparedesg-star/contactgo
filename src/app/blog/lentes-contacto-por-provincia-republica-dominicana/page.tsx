export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'

const meta: BlogMeta = {
  slug: 'lentes-contacto-por-provincia-republica-dominicana',
  title: 'Lentes de Contacto por Provincia en RD: Envío y Plazos',
  h1: 'Lentes de contacto por provincia en República Dominicana: envío y plazos',
  description: 'Costo de envío y plazos de lentes de contacto en cada provincia de República Dominicana. RD$250 en Distrito Nacional y Gran Santo Domingo; RD$350 en el resto del país.',
  publishedAt: '2026-12-07',
  readMinutes: 5,
  category: 'Envíos',
  faq: [
    { q: '¿Cuánto cuesta el envío en mi provincia?', a: 'Distrito Nacional y los municipios del Gran Santo Domingo pagan RD$250. El resto del país paga RD$350.' },
    { q: '¿Cuánto tarda mi pedido?', a: 'Esféricos: 24 a 72 horas. Colores: 24 a 48 horas. Multifocales: 1 a 5 días. Tóricos (bajo pedido): 25 a 45 días.' },
  ],
  relatedSlugs: [
    'lentes-contacto-distrito-nacional',
    'lentes-contacto-santo-domingo-provincia',
    'lentes-contacto-santiago-republica-dominicana',
    'lentes-contacto-punta-cana-entrega',
  ],
}

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://www.contactgo.net/blog/${meta.slug}` },
  openGraph: { title: meta.h1, description: meta.description, url: `https://www.contactgo.net/blog/${meta.slug}` },
}

export default function Page() {
  return (
    <BlogArticle meta={meta}>
      <p>Revisado por el Equipo de Oftalmólogos de ContactGo.</p>
      <h2>Costo de envío por provincia</h2>
      <p>Distrito Nacional y los municipios del Gran Santo Domingo pagan <strong>RD$250</strong>. El resto del país paga <strong>RD$350</strong>.</p>
      <p>Los municipios del Gran Santo Domingo son: Santo Domingo Este, Santo Domingo Oeste, Santo Domingo Norte, Boca Chica, Los Alcarrizos, Pedro Brand y San Antonio de Guerra.</p>
      <h2>Plazos de entrega (iguales en todo el país)</h2>
      <ul className="list-disc pl-5">
        <li>Lentes esféricos: 24 a 72 horas.</li>
        <li>Lentes de color: 24 a 48 horas.</li>
        <li>Lentes multifocales: 1 a 5 días.</li>
        <li>Lentes tóricos (bajo pedido): 25 a 45 días.</li>
      </ul>
      <h2>Tu provincia</h2>
      <table className="w-full text-sm border-collapse">
        <thead><tr className="text-left border-b"><th className="py-2 pr-4">Provincia</th><th className="py-2 pr-4">Envío</th><th className="py-2">Zona</th></tr></thead>
        <tbody>
              <tr><td className="py-2 pr-4">Distrito Nacional</td><td className="py-2 pr-4 font-semibold">RD$250</td><td className="py-2"><Link href="/blog/lentes-contacto-distrito-nacional" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Santo Domingo (Gran Santo Domingo)</td><td className="py-2 pr-4 font-semibold">RD$250</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Santo Domingo (resto de la provincia)</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">San Cristóbal</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Azua</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Baoruco</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Barahona</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Independencia</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Pedernales</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Peravia</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">San Juan</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">San José de Ocoa</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santo-domingo-provincia" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Dajabón</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Duarte</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Elías Piña</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Espaillat</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">María Trinidad Sánchez</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Monte Cristi</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Puerto Plata</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Samaná</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Sánchez Ramírez</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Santiago</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Santiago Rodríguez</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Valverde</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">La Vega</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Hermanas Mirabal</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-santiago-republica-dominicana" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">La Altagracia</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-punta-cana-entrega" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">La Romana</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-punta-cana-entrega" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">El Seibo</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-punta-cana-entrega" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Hato Mayor</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-punta-cana-entrega" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">San Pedro de Macorís</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-punta-cana-entrega" className="text-teal-700 underline">ver zona</Link></td></tr>
              <tr><td className="py-2 pr-4">Monte Plata</td><td className="py-2 pr-4 font-semibold">RD$350</td><td className="py-2"><Link href="/blog/lentes-contacto-punta-cana-entrega" className="text-teal-700 underline">ver zona</Link></td></tr>
        </tbody>
      </table>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
