export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import PrecioVivo from '@/components/ui/PrecioVivo'

const meta: BlogMeta = {
  slug: 'receta-para-lentes-de-contacto-rd-cuando-renovar',
  title: 'Receta para Lentes de Contacto en RD: Cuándo Renovarla',
  h1: 'Receta para lentes de contacto en RD: cuándo renovarla',
  description: 'Cuándo tu receta de lentes de contacto deja de estar vigente, qué datos revisar antes de comprar y cómo usar la calculadora de receta de ContactGo.',
  publishedAt: '2026-12-06',
  readMinutes: 5,
  category: 'Receta',
  faq: [
    { q: '¿Cuánto tiempo dura una receta de lentes de contacto?',
      a: 'En ContactGo pedimos una receta vigente, con no más de 12 meses de emisión.' },
    { q: '¿Puedo usar la receta de gafas?',
      a: 'No necesariamente. La receta de lentes de contacto y la de gafas se calculan de forma distinta. Consulta con tu profesional.' }
  ],
  relatedSlugs: [
    'como-leer-tu-receta',
    'cuando-cambiar-graduacion-lentes-contacto-senales-rd',
    'receta-vencida-vs-graduacion-cambiada-diferencia-rd'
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
      <h2>Cuándo tu receta deja de servir</h2>
      <p>Si tu receta tiene más de <strong>12 meses</strong> de emisión, o si notas cambios en la visión, consulta con tu profesional antes de comprar.</p>
      <h2>Qué revisar antes de comprar</h2>
      <ul>
        <li>Fecha de emisión y vigencia.</li>
        <li>Esfera (SPH) de cada ojo.</li>
        <li>Cilindro (CYL) y eje (AXIS), si aplica.</li>
        <li>Adición (ADD), si necesitas visión de cerca.</li>
      </ul>
      <p>Puedes verificar la compatibilidad de tu graduación con la <Link href="/receta">calculadora de receta</Link>.</p>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
