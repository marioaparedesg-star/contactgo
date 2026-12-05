import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { getEntrega } from '@/lib/delivery-times'
import ProductoClient from './ProductoClient'
import { createClient } from '@supabase/supabase-js'
export const revalidate = 300
// Regeneración de la ficha: se vuelve a construir al desplegar para tomar la imagen actual del producto.

// ═══════════════════════════════════════════════════════════════════
// ARQUITECTURA: Separación definitiva de responsabilidades
//
//  products.*_disponibles  → parámetros OFICIALES del fabricante
//                            Siempre completos. Nunca truncados.
//                            Son la fuente de verdad para los selectores.
//
//  product_inventory       → stock por combinación específica (logística)
//                            Solo responde: ¿hay unidades de esta combo?
//                            NUNCA determina qué opciones mostrar.
//
//  Selectores: siempre muestran el rango oficial completo del producto.
//  Botón "Comprar": desactivado solo si la combinación seleccionada
//                   no tiene stock en ese momento.
//
//  Errores eliminados:
//   - filter(Boolean): 0.00 (plano) es un valor óptico válido, no falsy
//   - Truncado a 1000 filas: la RPC get_stock_map usa SELECT DISTINCT
//     y devuelve todas las combos sin límite implícito
// ═══════════════════════════════════════════════════════════════════
async function getProduct(slug: string) {
  // Catálogo público: cliente anónimo SIN cookies (evita DYNAMIC_SERVER_USAGE en páginas estáticas de Next 15)
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  // Buscar primero por slug, si no encuentra intenta por id (UUID)
  // Cubre links viejos que usaban el UUID como identificador
  let { data } = await sb.from('products')
    .select('*, reviews:product_reviews(id, rating, comment, user_name, ciudad, verified, approved, created_at)')
    .eq('slug', slug).maybeSingle()

  if (!data) {
    // Fallback: buscar por id (para links históricos con UUID)
    const { data: byId } = await sb.from('products')
      .select('*, reviews:product_reviews(id, rating, comment, user_name, ciudad, verified, approved, created_at)')
      .eq('id', slug).maybeSingle()
    data = byId
  }
  if (!data) return null

  // Los productos archivados dejan de ser páginas de venta e indexación.
  // Redirigir sus enlaces históricos a una categoría activa evita enlaces rotos.
  if (!data.activo || data.archivado) {
    const destino = data.tipo === 'color' ? '/color'
      : data.tipo === 'solucion' ? '/soluciones'
      : data.tipo === 'gota' ? '/gotas'
      : '/catalogo'
    permanentRedirect(destino)
  }

  // ── CAPA 1: Parámetros oficiales ────────────────────────────────
  // Vienen directamente de products.*_disponibles.
  // No se modifican. No se filtran. No se sobreescriben con inventario.
  // El plano 0.00, los positivos, los negativos — todos son válidos.

  // ── CAPA 2: Mapa de stock (solo para validar botón "Comprar") ───
  // RPC get_stock_map: SELECT DISTINCT sph, cyl, axis, add_power, color
  //   WHERE product_id = X AND stock > 0
  // Sin limit implícito. Sin truncado. Sin order (no se necesita).
  const { data: stockMap } = await sb.rpc('get_stock_map', {
    p_product_id: data.id
  })

  // tiene_variantes_reales: ¿hay al menos una combinación con stock?
  // false → PDP muestra aviso "consultar por WhatsApp"
  data.tiene_variantes_reales = !!(stockMap && stockMap.length > 0)

  // stock_map: array de combos con stock para varianteSeleccionadaTieneStock()
  // El Client Component lo usa SOLO para habilitar/deshabilitar el botón
  data.stock_map = stockMap ?? []

  // CRÍTICO: sph_disponibles, cyl_disponibles, axis_disponibles, add_disponibles
  // se pasan SIN modificar — contienen los rangos oficiales del fabricante
  // auditados contra IFUs oficiales (migración auditoria_parametros_opticos_correctos)

  return data
}


export async function generateStaticParams() {
  // Pre-renderizar los productos más visitados en build time
  // Graceful fallback si env vars no están disponibles (build local sin .env.local)
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return []
  }
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )
    const { data } = await sb
      .from('products')
      .select('slug')
      .eq('activo', true)
      .or('archivado.is.null,archivado.eq.false')
      .gt('stock', 0)
      .limit(20) // Pre-renderizar top 20 productos en build
    return (data ?? []).map((p: { slug: string }) => ({ slug: p.slug }))
  } catch {
    return [] // Fallback: ISR renderizará en el primer request
  }
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const data = await getProduct(slug)
  if (!data) return { title: 'Producto no encontrado' }

  const url = `https://www.contactgo.net/producto/${slug}`
  const desc = data.descripcion
    ? data.descripcion.slice(0, 155)
    : `${data.nombre} — Compra ${data.nombre} en ContactGo República Dominicana. Consulta el plazo de entrega según el tipo de lente. ${data.marca ? 'Marca: ' + data.marca + '.' : ''}`

  return {
    title: `${data.nombre} | ContactGo República Dominicana`,
    description: desc,
    alternates: { canonical: url.startsWith("https://www.") ? url : url.replace("https://", "https://www.") },
    openGraph: {
      type: 'website' as const,
      title: data.nombre,
      description: desc,
      url,
      images: (() => {
      const colImgs = (data as any).imagenes_por_color as Record<string,string> | undefined
      const firstColorImg = colImgs && Object.values(colImgs)[0]
        ? `https://www.contactgo.net${Object.values(colImgs)[0]}`
        : null
      const ogImgUrl = firstColorImg ?? data.imagen_url ?? 'https://www.contactgo.net/og-1200x630.jpg'
      return [{ url: ogImgUrl, width: 800, height: 800, alt: data.nombre }]
    })(),
      locale: 'es_DO',
      siteName: 'ContactGo',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${data.nombre} — RD$${Number(data.precio).toLocaleString()} | ContactGo`,
      description: desc,
      images: data.imagen_url ? [data.imagen_url] : ['https://www.contactgo.net/og-1200x630.jpg'],
    },
    other: {
      'product:price:amount': String(data.precio),
      'product:price:currency': 'DOP',
      'product:availability': (data.stock ?? 0) > 0 ? 'in stock' : 'out of stock',
      'product:brand': data.marca ?? 'ContactGo',
      'product:condition': 'new',
    },
  }
}
export default async function ProductoPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()

  // Reseñas con aprobación editorial y texto, asociadas al producto.
  // La consulta trae solo las columnas reales de product_reviews; no contiene orden_id.
  const reviews = (product.reviews ?? []).filter((r: any) =>
    r.approved === true
    && r.verified === true
    && typeof r.comment === 'string'
    && r.comment.trim() !== ''
    && Number.isInteger(Number(r.rating))
    && Number(r.rating) >= 1
    && Number(r.rating) <= 5
  )
  const avgRating = reviews.length
    ? reviews.reduce((s: number, r: any) => s + r.rating, 0) / reviews.length
    : null

  const entregaInfo = getEntrega(product.tipo, product.nombre)
  const esTorico = product.tipo === 'torico' || product.tipo === 'multifocal_torico' || /toric|tórico|torico/i.test(product.nombre)
  const esMultifocal = product.tipo === 'multifocal' && !esTorico
  const esCuidado = product.tipo === 'solucion' || product.tipo === 'gota'
  const handlingMin = esTorico || esMultifocal ? entregaInfo.dias_min : esCuidado ? 1 : 0
  const handlingMax = esTorico || esMultifocal ? entregaInfo.dias_max : 1
  const transitMin = esTorico || esMultifocal || esCuidado ? 0 : 1
  const transitMax = esTorico || esMultifocal || esCuidado ? 0 : 2

  // ── Product Schema ──────────────────────────────────────────
  const productSchema: any = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `https://www.contactgo.net/producto/${product.slug}#product`,
    "name": product.nombre,
    "description": product.descripcion ?? `${product.nombre} disponible en ContactGo República Dominicana.`,
    "image": product.imagen_url ?? "https://www.contactgo.net/icon-512.png",
    "brand": { "@type": "Brand", "name": product.marca ?? "ContactGo" },
    "sku": product.id,
    "mpn": product.codigo_fabricante ? String(product.codigo_fabricante) : undefined,
    // Publicar GTIN solo cuando tiene formato global válido. Nunca inventar identificadores.
    ...(() => {
      const raw = String((product as any).gtin ?? (product as any).ean ?? '').replace(/[^0-9]/g, '')
      if (![8, 12, 13, 14].includes(raw.length)) return {}
      const digits = raw.split('').map(Number)
      const check = digits.pop()!
      const sum = digits.reverse().reduce((total, digit, index) => total + digit * (index % 2 === 0 ? 3 : 1), 0)
      const expected = (10 - (sum % 10)) % 10
      if (check !== expected) return {}
      const key = raw.length === 8 ? 'gtin8' : raw.length === 12 ? 'gtin12' : raw.length === 13 ? 'gtin13' : 'gtin14'
      return { [key]: raw }
    })(),
    // Google espera un valor de color corto por producto; no concatenar todo el catálogo de variantes.
    ...(product.colores_disponibles?.length
      ? { "color": String(product.colores_disponibles[0]).trim().slice(0, 100) }
      : {}),
    // ── Imagen con color: primera imagen disponible para el schema ─────────────
    ...(() => {
      const colImgs = (product as any).imagenes_por_color as Record<string,string> | undefined
      if (!colImgs || !Object.values(colImgs)[0]) return {}
      return { "image": [`https://www.contactgo.net${Object.values(colImgs)[0]}`, product.imagen_url].filter(Boolean) }
    })(),
    "url": `https://www.contactgo.net/producto/${product.slug}`,
    "offers": {
      "@type": "Offer",
      "url": `https://www.contactgo.net/producto/${product.slug}`,
      "priceCurrency": "DOP",
      "price": String(product.precio ?? 0),
      "itemCondition": "https://schema.org/NewCondition",
      "availability": product.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      "seller": { "@type": "Organization", "name": "ContactGo", "url": "https://www.contactgo.net" },
      "hasMerchantReturnPolicy": {
          "@type": "MerchantReturnPolicy",
          "applicableCountry": "DO",
          "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
          "merchantReturnDays": 7,
          "returnMethod": "https://schema.org/ReturnByMail",
          "returnFees": "https://schema.org/FreeReturn",
          "merchantReturnLink": "https://www.contactgo.net/devoluciones",
          "description": "Devolución dentro de 7 días de la entrega solo para cajas selladas, sin abrir y en empaque original. Pedidos tóricos: corrección o cancelación dentro de 48 horas desde la confirmación del pedido. No aplica a productos excluidos en la política publicada."
        },
      "shippingDetails": [
        {
          "@type": "OfferShippingDetails",
          "shippingRate": { "@type": "MonetaryAmount", "value": "250", "currency": "DOP" },
          "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "DO", "addressRegion": "Distrito Nacional" },
          "shippingLabel": "DO-standard",
          "shippingSettingsLink": "https://www.contactgo.net/envios-y-entregas",
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": { "@type": "QuantitativeValue", "minValue": handlingMin, "maxValue": handlingMax, "unitCode": "DAY" },
            "transitTime": { "@type": "QuantitativeValue", "minValue": transitMin, "maxValue": transitMax, "unitCode": "DAY" }
          }
        },
        {
          "@type": "OfferShippingDetails",
          "shippingRate": { "@type": "MonetaryAmount", "value": "250", "currency": "DOP" },
          "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "DO", "addressRegion": "Santo Domingo" },
          "shippingLabel": "DO-standard",
          "shippingSettingsLink": "https://www.contactgo.net/envios-y-entregas",
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": { "@type": "QuantitativeValue", "minValue": handlingMin, "maxValue": handlingMax, "unitCode": "DAY" },
            "transitTime": { "@type": "QuantitativeValue", "minValue": transitMin, "maxValue": transitMax, "unitCode": "DAY" }
          }
        },
        {
          "@type": "OfferShippingDetails",
          "shippingRate": { "@type": "MonetaryAmount", "value": "350", "currency": "DOP" },
          "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "DO" },
          "shippingLabel": "DO-standard",
          "shippingSettingsLink": "https://www.contactgo.net/envios-y-entregas",
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": { "@type": "QuantitativeValue", "minValue": handlingMin, "maxValue": handlingMax, "unitCode": "DAY" },
            "transitTime": { "@type": "QuantitativeValue", "minValue": transitMin, "maxValue": transitMax, "unitCode": "DAY" }
          }
        }
      ],
      "description": "Envío: RD$250 en Santo Domingo y Gran Santo Domingo; RD$350 en el interior. Gratis desde RD$8,000. Los productos disponibles suelen entregarse en 24 a 72 horas, según ciudad y disponibilidad; multifocales, 1 a 5 días; tóricos bajo pedido, 25 a 45 días; soluciones y gotas, normalmente 24 horas. Consulta https://www.contactgo.net/envios-y-entregas."
    }
  }

  // ── Agregar datos de reseñas reales ─────────────────────────
  // reviewCount siempre corresponde al conjunto aprobado del que sale el promedio.
  if (reviews.length > 0) {
    const avgRatingReal = reviews.reduce((s: number, r: any) => s + Number(r.rating), 0) / reviews.length
    productSchema.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": avgRatingReal.toFixed(1),
      "reviewCount": reviews.length,
      "bestRating": 5,
      "worstRating": 1
    }
    productSchema.review = reviews.slice(0, 5).map((r: any) => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": r.user_name ?? "Cliente verificado" },
      "datePublished": r.created_at?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": Number(r.rating),
        "bestRating": 5,
        "worstRating": 1
      },
      "reviewBody": r.comment.trim()
    }))
  }

  // ── Breadcrumb Schema ───────────────────────────────────────
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question',
        name: `¿Cuánto dura una caja de ${product.nombre}?`,
        acceptedAnswer: { '@type': 'Answer', text: `${product.nombre} es de reemplazo ${(product.reemplazo||'').toLowerCase()}. ${product.contenido ? `Cada caja contiene ${product.contenido}.` : ''}` } },
      { '@type': 'Question',
        name: `¿${product.nombre} tiene protección UV?`,
        acceptedAnswer: { '@type': 'Answer', text: product.proteccion_uv ? `Sí, ${product.nombre} incluye protección UV.` : `${product.nombre} no incluye protección UV.` } },
      { '@type': 'Question',
        name: `¿Dónde comprar ${product.nombre} en República Dominicana?`,
        acceptedAnswer: { '@type': 'Answer', text: `Puedes comprar ${product.nombre} en ContactGo (contactgo.net), la tienda especializada de lentes de contacto en República Dominicana. Envío a todo el país.` } },
    ],
  }

  // Escapar caracteres que podrían cerrar la etiqueta <script> en JSON-LD.
  // React no escapa el contenido de dangerouslySetInnerHTML.
  const safeJsonLd = (value: unknown) => JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\\u2028/g, '\\u2028')
    .replace(/\\u2029/g, '\\u2029')

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.contactgo.net" },
      { "@type": "ListItem", "position": 2, "name": "Catálogo", "item": "https://www.contactgo.net/catalogo" },
      { "@type": "ListItem", "position": 3, "name": product.nombre, "item": `https://www.contactgo.net/producto/${product.slug}` }
    ]
  }

  return (
    <>
      {/* Preload imagen principal — mejora LCP en PDP */}
      {product.imagen_url && (
        // @ts-ignore — fetchpriority es atributo válido pero TS no lo reconoce aún
        <link rel="preload" as="image" href={product.imagen_url} fetchPriority="high" />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
      <ProductoClient
        product={{
          ...product,
          avg_rating: avgRating ?? null,
          review_count: reviews.length,
          reviews: reviews,
        } as any}
        variants={[]}
      />
    </>
  )
}
