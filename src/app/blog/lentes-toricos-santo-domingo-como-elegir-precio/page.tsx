export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import PrecioVivo from '@/components/ui/PrecioVivo'

const meta: BlogMeta = {
  slug: 'lentes-toricos-santo-domingo-como-elegir-precio',
  title: 'Lentes Tóricos en Santo Domingo: Cómo Elegir y Cuánto Cuestan',
  h1: 'Lentes tóricos en Santo Domingo: cómo elegir y cuánto cuestan',
  description: 'Guía para elegir lentes tóricos para astigmatismo en Santo Domingo: qué datos de la receta necesitas, precios del catálogo y plazo de fabricación de 25 a 45 días.',
  publishedAt: '2026-12-06',
  readMinutes: 7,
  category: 'Astigmatismo',
  faq: [
    { q: '¿Qué es un lente tórico?',
      a: 'Es un lente que corrige el astigmatismo. Necesita el cilindro (CYL) y el eje (AXIS) de tu receta.' },
    { q: '¿Cuánto tarda un lente tórico?',
      a: 'Los tóricos son bajo pedido: fabricación de 25 a 45 días.' },
    { q: '¿Puedo cambiar la graduación después de pedirlo?',
      a: 'Las correcciones de un pedido tórico se gestionan dentro de las 48 horas desde la confirmación.' }
  ],
  relatedSlugs: [
    'lentes-astigmatismo-precio-republica-dominicana',
    'lentes-de-contacto-para-astigmatismo-rd',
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
      <h2>Qué datos necesitas de tu receta</h2>
      <p>Para un tórico necesitas la <strong>esfera (SPH)</strong>, el <strong>cilindro (CYL)</strong> y el <strong>eje (AXIS)</strong> de cada ojo. Un eje mal anotado cambia la corrección.</p>
      <h2>Precios de tóricos en el catálogo</h2>
      <ul>
        <li>ACUVUE OASYS for Astigmatism: <PrecioVivo slug="acuvue-oasys-for-astigmatism-lentes-toricos-dominicana" /></li>
        <li>Biofinity Toric: <PrecioVivo slug="biofinity-toric-lentes-astigmatismo-coopervision-dominicana" /></li>
        <li>Avaira Vitality Toric: <PrecioVivo slug="avaira-vitality-toric-lentes-astigmatismo-dominicana" /></li>
        <li>clariti 1 day toric: <PrecioVivo slug="clariti-1-day-toric-lentes-contacto-diarios-astigmatismo-dominicana" /></li>
      </ul>
      <h2>Plazo de entrega</h2>
      <p>Los tóricos son bajo pedido. El plazo de fabricación es de <strong>25 a 45 días</strong>, sin contar el envío.</p>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
