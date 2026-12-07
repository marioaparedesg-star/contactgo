export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import PrecioVivo from '@/components/ui/PrecioVivo'

const meta: BlogMeta = {
  slug: 'envio-lentes-de-contacto-republica-dominicana-plazos',
  title: 'Envío de Lentes de Contacto en RD: Costos y Plazos',
  h1: 'Envío de lentes de contacto en República Dominicana: costos y plazos',
  description: 'Costo de envío de lentes de contacto en RD: RD$250 a Santo Domingo y RD$350 al interior. Plazos de entrega por tipo de lente, desde 24 horas hasta 45 días.',
  publishedAt: '2026-12-06',
  readMinutes: 4,
  category: 'Envíos',
  faq: [
    { q: '¿Cuánto cuesta el envío?',
      a: 'RD$250 a Santo Domingo y RD$350 al interior del país. El envío es gratis desde RD$8,000.' },
    { q: '¿Cuánto tarda en llegar mi pedido?',
      a: 'Depende del tipo de lente: esféricos de 24 a 72 horas, colores de 24 a 48 horas, multifocales de 1 a 5 días y tóricos de 25 a 45 días.' }
  ],
  relatedSlugs: [
    'lentes-de-contacto-esfericos-precio-rd',
    'lentes-toricos-santo-domingo-como-elegir-precio',
    'lentes-de-color-precio-rd-graduacion'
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
      <h2>Costo de envío</h2>
      <ul>
        <li>Santo Domingo: <strong>RD$250</strong></li>
        <li>Interior del país: <strong>RD$350</strong></li>
        <li>Gratis desde <strong>RD$8,000</strong></li>
      </ul>
      <h2>Plazos por tipo de lente</h2>
      <ul>
        <li>Esféricos: 24 a 72 horas</li>
        <li>Colores: 24 a 48 horas</li>
        <li>Multifocales: 1 a 5 días</li>
        <li>Tóricos (bajo pedido): 25 a 45 días</li>
      </ul>
      <p>Los plazos comienzan a contar según el horario de corte y los días laborables.</p>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
