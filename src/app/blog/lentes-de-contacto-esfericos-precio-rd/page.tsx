export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import PrecioVivo from '@/components/ui/PrecioVivo'

const meta: BlogMeta = {
  slug: 'lentes-de-contacto-esfericos-precio-rd',
  title: 'Lentes de Contacto Esféricos: Precios y Tipos en RD 2026',
  h1: 'Lentes de contacto esféricos: precios y tipos en República Dominicana',
  description: 'Qué son los lentes esféricos, cómo se diferencian por tipo de reemplazo y cuánto cuestan en RD. Precios del catálogo y entrega de 24 a 72 horas.',
  publishedAt: '2026-12-06',
  readMinutes: 6,
  category: 'Precios',
  faq: [
    { q: '¿Qué son los lentes esféricos?',
      a: 'Son lentes que corrigen solo la miopía o la hipermetropía, sin astigmatismo ni presbicia. Tu receta muestra un valor de esfera (SPH) y no un cilindro.' },
    { q: '¿Cuánto tardan en llegar?',
      a: 'Los lentes esféricos tienen entrega de 24 a 72 horas en todo el país.' },
    { q: '¿Necesito receta para comprarlos?',
      a: 'Sí. Los lentes de contacto son dispositivos médicos y requieren una receta vigente.' }
  ],
  relatedSlugs: [
    'lentes-diarios-vs-mensuales',
    'tipos-de-lentes-de-contacto',
    'como-leer-tu-receta'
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
      <h2>Qué son los lentes esféricos</h2>
      <p>Los lentes esféricos corrigen la <strong>miopía</strong> y la <strong>hipermetropía</strong>. Su receta indica solo la esfera (SPH), sin cilindro.</p>
      <h2>Precios actuales en ContactGo</h2>
      <ul>
        <li>1-DAY ACUVUE MOIST: <PrecioVivo slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /></li>
        <li>Biofinity: <PrecioVivo slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" /></li>
        <li>Avaira Vitality: <PrecioVivo slug="avaira-vitality-lentes-contacto-mensuales-coopervision-dominicana" /></li>
        <li>clariti 1 day: <PrecioVivo slug="clariti-1-day-lentes-contacto-diarios-dominicana" /></li>
      </ul>
      <p>Los precios se leen directamente del catálogo y pueden cambiar; consulta el precio vigente en cada producto.</p>
      <h2>Entrega</h2>
      <p>Los lentes esféricos se entregan en <strong>24 a 72 horas en todo el país</strong>.</p>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
