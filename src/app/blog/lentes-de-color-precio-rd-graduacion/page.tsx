export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import PrecioVivo from '@/components/ui/PrecioVivo'

const meta: BlogMeta = {
  slug: 'lentes-de-color-precio-rd-graduacion',
  title: 'Lentes de Color en RD: Precios y Graduación 2026',
  h1: 'Lentes de color en República Dominicana: precios y graduación',
  description: 'Lentes de color con y sin graduación en RD: opciones, precio actual del catálogo y entrega de 24 a 48 horas. Uso responsable y con receta si la necesitas.',
  publishedAt: '2026-12-06',
  readMinutes: 5,
  category: 'Lentes de color',
  faq: [
    { q: '¿Los lentes de color necesitan receta?',
      a: 'Si necesitas corrección visual, sí. Los lentes de color sin graduación también son dispositivos médicos y deben usarse con indicación profesional.' },
    { q: '¿Cuánto tardan en llegar?',
      a: 'Los lentes de color tienen entrega de 24 a 48 horas en todo el país.' }
  ],
  relatedSlugs: [
    'lentes-contacto-colores-precio-republica-dominicana',
    'lentes-color-ojos-claros-vs-oscuros-rd',
    'lentes-contacto-colores-rd'
  ],
}

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://www.contactgo.net/blog/${meta.slug}` },
  openGraph: {
    title: meta.h1, description: meta.description,
    url: `https://www.contactgo.net/blog/${meta.slug}`,
  },
}

export default function Page() {
  return (
    <BlogArticle meta={meta}>
      <p>Revisado por el Equipo de Oftalmólogos de ContactGo.</p>
      <h2>Opciones de color con y sin graduación</h2>
      <p>AIR OPTIX COLORS está disponible con graduación o sin graduación, con doce tonos. Confirma tu receta antes de comprar.</p>
      <h2>Precio actual</h2>
      <ul>
        <li>AIR OPTIX COLORS: <PrecioVivo slug="air-optix-colors-lentes-contacto-color-dominicana" /></li>
      </ul>
      <h2>Entrega</h2>
      <p>Los lentes de color se entregan en <strong>24 a 48 horas en todo el país</strong>.</p>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
