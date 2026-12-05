export const revalidate = 86400
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'

const meta: BlogMeta = {
  slug: 'lentes-contacto-entrega-mismo-dia-santo-domingo-rd',
  title: 'Entrega de Lentes de Contacto en Santo Domingo: Plazos Reales',
  h1: '¿Necesitas lentes de contacto hoy en Santo Domingo? Conoce los plazos reales',
  description: 'Conoce los tiempos reales de entrega de lentes de contacto en Santo Domingo: 24 a 72 horas para productos disponibles, con plazos especiales para multifocales y tóricos. La entrega el mismo día no está garantizada.',
  publishedAt: '2026-08-27',
  readMinutes: 5,
  category: 'Entrega',
  faq: [
    { q: '¿Hasta qué hora puedo pedir para que llegue el mismo día?',
      a: 'ContactGo no garantiza entrega el mismo día. El plazo estándar para productos disponibles es de 24 a 72 horas, según destino y disponibilidad. Escríbenos por WhatsApp si necesitas una opción más rápida para confirmar si existe una ruta disponible.' },
    { q: '¿Todos los productos se entregan en 24 a 72 horas?',
      a: 'No. Los multifocales suelen requerir de 1 a 5 días y los tóricos bajo pedido, de 25 a 45 días. La disponibilidad y el destino también pueden cambiar el plazo.' },
    { q: '¿Qué hago si necesito lentes con urgencia?',
      a: 'Escríbenos por WhatsApp para confirmar disponibilidad y la próxima ruta posible. No podemos garantizar entrega el mismo día; el plazo estándar es de 24 a 72 horas para productos disponibles.' },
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
  keywords: 'tiempos de entrega lentes de contacto santo domingo, entrega urgente lentes de contacto RD, plazos ContactGo',
}

export default function Page() {
  return (
    <BlogArticle meta={meta}>
      <p>Se te acabó la caja, se te rompió el último lente, o simplemente lo olvidaste en casa antes de un viaje — sea cual sea la razón, si necesitas lentes de contacto urgente en Santo Domingo, aquí te explicamos qué esperar realmente, sin promesas exageradas.</p>

      <h2>¿Qué plazo real de entrega puedes esperar?</h2>

      <p>ContactGo no garantiza entregas el mismo día. Para productos disponibles, el plazo estándar estimado es de <strong>24 a 72 horas</strong>, según la ubicación y la disponibilidad. Si necesitas una entrega más rápida, podemos revisar si existe una ruta anterior, pero debe confirmarse directamente.</p>

      <ul>
        <li><strong>El horario de tu pedido importa</strong> — influye en el procesamiento, pero no garantiza entrega ese mismo día</li>
        <li><strong>El producto debe estar en stock regular</strong> — no todos los productos están siempre disponibles de inmediato</li>
        <li><strong>Tu zona influye en el plazo</strong> — la ruta y la ubicación pueden modificar la estimación de 24 a 72 horas</li>
      </ul>

      <h2>¿Qué productos requieren más tiempo?</h2>

      <p>Los <strong>pedidos especiales</strong> — como graduaciones muy altas fuera del rango estándar, o versiones XR (rango extendido) que algunas marcas requieren pedir directamente al proveedor — no están disponibles de inmediato, sin importar qué tan rápido quiera procesarse el pedido. Esto puede tomar semanas adicionales, y ninguna tienda seria puede prometerte lo contrario.</p>

      <h2>Si no llegas a tiempo para el mismo día, ¿qué sigue?</h2>

      <p>La gran mayoría de tiendas especializadas en RD ofrecen <strong>entrega en 24-72 horas</strong> como estándar — que sigue siendo rápido para la mayoría de situaciones. Si tu necesidad es realmente urgente (por ejemplo, un viaje al día siguiente), tu mejor opción es escribir directo por WhatsApp explicando tu situación específica — muchas tiendas tienen más flexibilidad para casos puntuales de la que muestra el checkout estándar de la web.</p>

      <h2>Consejo para no llegar a esta situación de nuevo</h2>

      <p>Si te ha pasado más de una vez quedarte sin lentes a último momento, considera un sistema de <strong>recompra automática o recordatorio</strong> — muchas tiendas, incluyendo ContactGo, ofrecen avisos antes de que se te terminen tus lentes actuales, para que pidas con tiempo y nunca dependas de una entrega urgente.</p>

      <h2>¿Necesitas lentes ahora mismo?</h2>

      <p>Escríbenos directo por WhatsApp al <strong>(809) 694-2268</strong> explicando tu situación — te decimos con honestidad si podemos llegar hoy o cuál es el tiempo real más rápido disponible para tu zona. O revisa nuestro <Link href="/catalogo">catálogo</Link> para ver disponibilidad en tiempo real.</p>
    </BlogArticle>
  )
}
