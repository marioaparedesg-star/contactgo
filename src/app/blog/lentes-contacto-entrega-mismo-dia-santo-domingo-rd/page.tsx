export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'

const meta: BlogMeta = {
  slug: 'lentes-contacto-entrega-mismo-dia-santo-domingo-rd',
  title: 'Entrega de lentes de contacto en Santo Domingo: plazos reales',
  h1: '¿Cuánto tarda un pedido de lentes de contacto en Santo Domingo?',
  description: 'Consulta los plazos reales de entrega en Santo Domingo: esféricos 24–48 horas, color siguiente día laborable, multifocales 1–5 días y tóricos 25–45 días calendario.',
  publishedAt: '2026-08-27',
  readMinutes: 5,
  category: 'Entrega',
  faq: [
    { q: '¿ContactGo garantiza la entrega el mismo día?',
      a: 'No. ContactGo no garantiza entregas el mismo día. En Santo Domingo, los lentes esféricos tienen un plazo estimado de 24 a 48 horas; los lentes de color se entregan el siguiente día laborable.' },
    { q: '¿Cuáles son los plazos por tipo de lente?',
      a: 'Esféricos: 24 a 48 horas en Santo Domingo; color: siguiente día laborable; multifocales: 1 a 5 días laborables; tóricos: 25 a 45 días calendario. Los pedidos especiales se confirman según disponibilidad.' },
    { q: '¿Qué pasa si hago el pedido después de las 3:00 p. m.?',
      a: 'Los pedidos confirmados después de las 3:00 p. m., en fines de semana o feriados comienzan a procesarse el siguiente día laborable.' },
  ],
  relatedSlugs: [
    'lentes-contacto-piantini-naco-bella-vista-santo-domingo',
    'donde-comprar-lentes-contacto-santo-domingo',
    'perdida-lente-contacto-ojo-que-hacer',
    'lentes-contacto-distrito-nacional',
  ],
}

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://www.contactgo.net/blog/${meta.slug}` },
  openGraph: {
    title: meta.h1, description: meta.description,
    url: `https://www.contactgo.net/blog/${meta.slug}`,
    type: 'article', locale: 'es_DO', siteName: 'ContactGo',
  },
  keywords: 'entrega lentes de contacto Santo Domingo, plazos de entrega lentes de contacto RD, envíos ContactGo',
}

export default function Page() {
  return (
    <BlogArticle meta={meta}>
      <p>Si necesitas reponer tus lentes, es importante conocer el plazo real según el producto y el destino. ContactGo publica estos tiempos estimados para que puedas planificar tu compra sin depender de una promesa de entrega inmediata.</p>

      <h2>¿ContactGo ofrece entrega el mismo día?</h2>
      <p>No ofrecemos una garantía general de entrega el mismo día. En Santo Domingo, el plazo estándar para lentes esféricos es de 24 a 48 horas. Los lentes de color se entregan el siguiente día laborable, sujeto a disponibilidad del tono.</p>

      <h2>Plazos de entrega por tipo de lente</h2>
      <table>
        <thead><tr><th>Tipo de producto</th><th>Plazo estimado en Santo Domingo</th></tr></thead>
        <tbody>
          <tr><td>Lentes esféricos</td><td>24 a 48 horas</td></tr>
          <tr><td>Lentes de color</td><td>Siguiente día laborable</td></tr>
          <tr><td>Lentes multifocales</td><td>1 a 5 días laborables</td></tr>
          <tr><td>Lentes tóricos</td><td>25 a 45 días calendario</td></tr>
          <tr><td>Soluciones y gotas</td><td>1 día laborable</td></tr>
        </tbody>
      </table>
      <p>Para destinos fuera de Santo Domingo, los lentes esféricos tienen un plazo estimado de 24 a 72 horas. Los demás plazos dependen del tipo de producto y de su disponibilidad.</p>

      <h2>Horario de corte y días no laborables</h2>
      <p>Los pedidos confirmados después de las 3:00 p. m., durante fines de semana o feriados comienzan a procesarse el siguiente día laborable. Los tiempos son estimados y pueden variar por inventario, graduación y logística.</p>

      <h2>¿Necesitas confirmar disponibilidad?</h2>
      <p>Escríbenos por WhatsApp al <strong>(809) 694-2268</strong> con el nombre del producto y tu graduación. Te confirmaremos la disponibilidad y el plazo estimado aplicable a tu pedido, sin prometer una entrega que no podamos garantizar.</p>

      <p>También puedes consultar el <Link href="/catalogo">catálogo</Link>, donde se muestran los productos y sus condiciones vigentes.</p>
    </BlogArticle>
  )
}
