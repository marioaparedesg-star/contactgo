export const dynamic = 'force-dynamic'
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogCatalogPrice from '@/components/blog/BlogCatalogPrice'
import BlogArticle, { type BlogMeta } from '@/components/blog/BlogArticle'

const meta: BlogMeta = {
  slug: 'lentes-de-contacto-miopia-alta-graduacion-fuerte-rd',
  title: 'Lentes de Contacto para Miopía Alta (-6.00 y más) en RD',
  h1: 'Lentes de contacto para miopía alta y graduaciones fuertes en República Dominicana',
  description: 'Guía completa para usuarios con miopía alta (-6.00 y más). Qué lentes de contacto conseguir en RD, cómo funciona el efecto vértice, y las mejores marcas con rango extendido.',
  publishedAt: '2026-07-30',
  readMinutes: 8,
  category: 'Salud',
  faq: [
    { q: '¿Hasta cuántas dioptrías cubren los lentes de contacto en RD?',
      a: 'El rango de graduación depende del modelo y de los parámetros disponibles. ContactGo lista Biofinity XR para graduaciones altas; consulta su ficha y confirma que el valor exacto de tu receta esté disponible.' },
    { q: '¿Por qué mi graduación de lentes de contacto es diferente a mis gafas si tengo miopía alta?',
      a: 'Se llama "efecto vértice". En graduaciones altas, la distancia entre el cristal de las gafas y el ojo puede modificar el poder requerido para el lente de contacto. La conversión debe realizarla un profesional; no uses una calculadora ni la receta de gafas para elegir lentes por tu cuenta.' },
    { q: '¿Puedo usar lentes de contacto con -10.00 o -12.00 en RD?',
      a: 'Biofinity XR aparece en el catálogo para graduaciones esféricas altas, con disponibilidad según el valor exacto. Consulta la ficha y confirma el parámetro con tu receta de lentes de contacto.' },
    { q: '¿Son más caros los lentes de contacto para miopía alta?',
      a: 'El precio depende del modelo y de la graduación. Biofinity XR — <BlogCatalogPrice slug="biofinity-xr-lentes-contacto-alta-graduacion-esferica-dominicana" />; Biofinity estándar — <BlogCatalogPrice slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" />. Consulta la ficha para confirmar disponibilidad y precio.' },
  ],
  relatedSlugs: [
    'biofinity-xr-precio-republica-dominicana',
    'como-leer-tu-receta',
    'lentes-contacto-vs-gafas-cual-es-mejor',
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
  keywords: 'lentes contacto miopia alta RD, graduacion alta lentes contacto, -6.00 -8.00 -10.00 lentes contacto, Biofinity XR republica dominicana',
}

export default function Page() {
  return (
    <BlogArticle meta={meta}>
      <p>Si tu graduación pasa de <strong>-6.00 dioptrías</strong>, probablemente ya conoces las incomodidades de las gafas de alta graduación: cristales gruesos, aro pesado, efecto de &quot;ojos pequeños&quot; desde afuera, y la distorsión periférica que limita tu visión lateral.</p>

      <p>La buena noticia: los lentes de contacto son <strong>especialmente ideales</strong> para personas con miopía alta. Al estar directamente sobre la córnea, eliminan la distorsión, el peso, y el efecto óptico que reduce el tamaño de tus ojos. Pero también hay consideraciones específicas que debes conocer.</p>

      <h2>¿Qué se considera miopía alta?</h2>
      <p>En términos clínicos:</p>
      <ul>
        <li><strong>Miopía leve:</strong> hasta -3.00 dioptrías</li>
        <li><strong>Miopía moderada:</strong> de -3.00 a -6.00</li>
        <li><strong>Miopía alta:</strong> de -6.00 a -10.00</li>
        <li><strong>Miopía magna (patológica):</strong> más de -10.00</li>
      </ul>
      <p>Aproximadamente el 15-20% de la población mundial tiene miopía alta o magna. En República Dominicana, es común encontrar pacientes con -8.00 a -12.00 que han venido usando gafas durante décadas sin explorar lentes de contacto — muchas veces porque su óptico no les explicó la opción o creían (incorrectamente) que &quot;no había lentes para esa graduación&quot;.</p>

      <h2>El efecto vértice: por qué tu receta cambia</h2>
      <p>Este es el punto clave que confunde a la mayoría de usuarios de miopía alta al pasar a lentes de contacto:</p>
      <p><strong>Tus gafas están a ~12 milímetros del ojo. Los lentes de contacto están sobre la córnea (0 mm).</strong></p>
      <p>Esa diferencia de posición hace que la potencia óptica efectiva cambie. Para graduaciones superiores a ±4.00, el ajuste es significativo:</p>
      <ul>
        <li>Gafas -6.00 → lente de contacto -5.50</li>
        <li>Gafas -8.00 → lente de contacto -7.25</li>
        <li>Gafas -10.00 → lente de contacto -8.75</li>
        <li>Gafas -12.00 → lente de contacto -10.25</li>
        <li>Gafas -15.00 → lente de contacto -12.50</li>
      </ul>
      <p>Si compras lentes con la misma graduación de tus gafas, vas a ver borroso o forzarás demasiado. La conversión debe formar parte de una receta específica para lentes de contacto emitida por un profesional. La receta de gafas no sustituye esa adaptación.</p>

      <h2>Marcas disponibles en RD para miopía alta</h2>

      <h3>Hasta -8.00 → cualquier marca estándar</h3>
      <p>Todas las marcas líderes cubren rangos hasta -8.00 con sus productos regulares:</p>
      <ul>
        <li><strong>Biofinity</strong> — <BlogCatalogPrice slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" /> (mensual)</li>
        <li><strong>ACUVUE Oasys</strong> — <BlogCatalogPrice slug="acuvue-oasys-hydraclear-plus-lentes-contacto-quincenal-dominicana" /> (quincenal)</li>
        <li><strong>Bausch+Lomb Ultra</strong> — <BlogCatalogPrice slug="bausch-lomb-ultra-lentes-contacto-mensuales-dominicana" /> (mensual)</li>
        <li><strong>1-DAY ACUVUE Moist</strong> — <BlogCatalogPrice slug="1-day-acuvue-moist-lentes-contacto-diarios-dominicana" /> (diario)</li>
      </ul>

      <h3>De -8.00 a -12.00 → versiones XR (Extended Range)</h3>
      <p>Cuando pasas de -8.00, necesitas versiones especiales:</p>
      <ul>
        <li><strong>Biofinity XR</strong> — disponible para graduaciones esféricas altas según la ficha del catálogo. Precio vigente: <BlogCatalogPrice slug="biofinity-xr-lentes-contacto-alta-graduacion-esferica-dominicana" />. Confirma el valor exacto antes de comprar.</li>
        <li>Otros modelos solo deben considerarse si la ficha del fabricante y tu receta confirman que cubren tu graduación.</li>
        
      </ul>

      <h3>Más de -12.00 → opciones limitadas</h3>
      <p>A partir de -12.00 las opciones se reducen significativamente:</p>
      <ul>
        <li><strong>Biofinity XR</strong> es la principal opción (hasta -15.00, con salto de 0.50 desde -10.00).</li>
        <li><strong>Lentes rígidos permeables (RGP)</strong> — no los vendemos en ContactGo pero un óptico especializado puede recomendarlos para casos extremos.</li>
      </ul>

      <h2>Ventajas de lentes de contacto vs gafas en miopía alta</h2>
      <ul>
        <li><strong>Sin distorsión periférica.</strong> Con gafas de alta graduación, la periferia distorsiona (efecto barril). Los lentes eliminan eso.</li>
        <li><strong>Sin cristales gruesos ni monturas pesadas.</strong> Comodidad extraordinaria.</li>
        <li><strong>Ojos se ven de tamaño normal.</strong> Las gafas de miopía alta minimizan visualmente los ojos.</li>
        <li><strong>Campo visual completo.</strong> No hay marco que limite tu visión.</li>
        <li><strong>Compatible con gafas de sol normales.</strong> No necesitas graduar gafas de sol adicionales.</li>
        <li><strong>Deportes, natación (con protección), fotografía.</strong> Actividades donde las gafas estorban.</li>
      </ul>

      <h2>Precauciones específicas para miopía alta</h2>
      <p>La miopía alta se asocia con córneas más elongadas y mayor riesgo de complicaciones oculares. Recomendaciones especiales:</p>
      <ul>
        <li><strong>Revisión anual con oftalmólogo</strong> (no solo optómetra). Miopía magna requiere seguimiento de retina periférica.</li>
        <li><strong>Prioriza materiales de alta transmisibilidad de oxígeno</strong> (Dk/t alto). Biofinity, ACUVUE Oasys y Air Optix HydraGlyde son los mejores en esto.</li>
        <li><strong>No excedas el tiempo de uso.</strong> Máximo 8-10 horas al día. Alterna con gafas.</li>
        <li><strong>Nunca duermas con lentes que no sean específicamente aprobados para uso nocturno.</strong> Aumenta riesgo de hipoxia corneal.</li>
        <li><strong>Consulta inmediatamente</strong> ante cualquier síntoma: ojo rojo, dolor, visión borrosa, sensibilidad excesiva a la luz.</li>
      </ul>

      <h2>Costo real de usar lentes de contacto con miopía alta</h2>
      <p>Comparativa anual (uso diario con lentes mensuales Biofinity XR):</p>
      <ul>
        <li>Consulta el precio vigente de Biofinity XR: <BlogCatalogPrice slug="biofinity-xr-lentes-contacto-alta-graduacion-esferica-dominicana" />.</li>
        <li>Si utilizas lentes reutilizables, considera también la solución multipropósito: <BlogCatalogPrice slug="opti-free-puremoist-solucion-multiproposito-dominicana" />.</li>
        
      </ul>
      <p>El costo anual depende de la graduación, la frecuencia de reemplazo, el número de cajas y los productos de cuidado. Compara el gasto total con la alternativa de gafas que te indique tu profesional.</p>

      <h2>Cómo pedir tus lentes XR en ContactGo</h2>
      <p>Como los lentes XR no son stock regular, seguimos este proceso:</p>
      <ol>
        <li>Nos contactas por <strong>WhatsApp (809) 694-2268</strong> con tu receta vigente específica para lentes de contacto.</li>
        <li>Confirmamos la disponibilidad del modelo y la graduación en el catálogo y con el proveedor.</li>
        <li>Te confirmamos el plazo de entrega según el modelo y la graduación.</li>
        <li>Confirmas el pedido y las condiciones de pago indicadas por el checkout.</li>
        <li>Recibes tu pedido con el costo de envío calculado según el destino. El envío gratis aplica a partir del mínimo publicado en el sitio.</li>
      </ol>

      <p>Si aún no tienes claro qué graduación de lentes te corresponde a partir de tu receta de gafas, prueba nuestra <Link href="/receta">calculadora gratuita</Link>.</p>
    </BlogArticle>
  )
}
