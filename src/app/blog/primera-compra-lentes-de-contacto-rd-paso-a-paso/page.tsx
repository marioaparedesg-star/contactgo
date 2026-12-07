export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'
import PrecioVivo from '@/components/ui/PrecioVivo'

const meta: BlogMeta = {
  slug: 'primera-compra-lentes-de-contacto-rd-paso-a-paso',
  title: 'Primera Compra de Lentes de Contacto en RD: Paso a Paso',
  h1: 'Primera compra de lentes de contacto en RD: paso a paso',
  description: 'Cómo hacer tu primera compra de lentes de contacto en República Dominicana: receta, elección del tipo de lente, pago y entrega, explicado paso a paso.',
  publishedAt: '2026-12-06',
  readMinutes: 6,
  category: 'Guía de compra',
  faq: [
    { q: '¿Necesito cuenta para comprar?',
      a: 'Sí. Para pagar necesitas iniciar sesión o crear una cuenta.' },
    { q: '¿Qué pasa si no sé qué lente elegir?',
      a: 'Revisa tu receta y, si tienes dudas, consulta con tu profesional antes de comprar.' }
  ],
  relatedSlugs: [
    'primeros-pasos-lentes-contacto-rd',
    'guia-principiantes-lentes-contacto-rd-2026',
    'envio-lentes-de-contacto-republica-dominicana-plazos'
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
      <h2>Paso 1: revisa tu receta</h2>
      <p>Ten a mano tu receta vigente con los valores de cada ojo.</p>
      <h2>Paso 2: elige el tipo de lente</h2>
      <p>Esféricos para miopía o hipermetropía, tóricos para astigmatismo, multifocales para presbicia y de color si lo necesitas.</p>
      <h2>Paso 3: confirma el plazo</h2>
      <p>Cada tipo tiene su plazo. Revísalo antes de pagar en la sección de <Link href="/envios-y-entregas">envíos y entregas</Link>.</p>
      <h2>Paso 4: paga y sigue tu pedido</h2>
      <p>Tu pedido aparece en tu cuenta con su estado, desde la recepción hasta la entrega.</p>
      <p><em>Este contenido es informativo. La graduación, el tipo de lente y el uso seguro los define tu profesional de la salud visual.</em></p>
    </BlogArticle>
  )
}
