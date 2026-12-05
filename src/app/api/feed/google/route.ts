export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSb() { return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!) }
const BASE = 'https://www.contactgo.net'

export async function GET() {
  const { data: products } = await getSb()
    .from('products').select('*').eq('activo', true).or('archivado.is.null,archivado.eq.false').gt('stock', 0).order('nombre')

  const items = (products ?? []).map(p => {
    // Sanitizar slug: remover caracteres no-ASCII que causan 404 en Next.js
    const rawSlug = p.slug ?? p.id
    const slug = rawSlug
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quitar diacríticos
      .replace(/[^a-z0-9\-]/gi, '-')                    // no-ASCII → guión
      .replace(/-+/g, '-')                               // guiones dobles → uno
    const categoriaGoogle = p.tipo === 'solucion' ? 6509 : p.tipo === 'gota' ? 2922 : 2923
    const tipo = p.tipo === 'esferico' ? 'Lentes Esféricos' : p.tipo === 'torico' ? 'Lentes Tóricos' :
                 p.tipo === 'multifocal' ? 'Lentes Multifocales' : p.tipo === 'color' ? 'Lentes de Color' :
                 p.tipo === 'solucion' ? 'Solución para Lentes' : 'Lentes de Contacto'
    const desc = (p.descripcion ?? `${tipo} ${p.marca} en República Dominicana.`).slice(0, 500)
    const esTorico = p.tipo === 'torico' || p.tipo === 'multifocal_torico' ||
      (p.tipo === 'multifocal' && /toric|tórico|torico/i.test(String(p.nombre ?? '')))
    // Merchant Center calcula estos rangos en días hábiles. Mantener el
    // desglose por categoría evita anunciar 1-3 días para multifocales o tóricos.
    const shippingTime = esTorico
      ? { minHandling: 24, maxHandling: 43, minTransit: 1, maxTransit: 2 }
      : p.tipo === 'multifocal'
        ? { minHandling: 1, maxHandling: 3, minTransit: 0, maxTransit: 2 }
        : p.tipo === 'solucion' || p.tipo === 'gota'
          ? { minHandling: 0, maxHandling: 1, minTransit: 0, maxTransit: 0 }
          : { minHandling: 0, maxHandling: 1, minTransit: 1, maxTransit: 2 }
    const gtinRaw = String(p.gtin ?? p.ean ?? p.upc ?? '').replace(/[^0-9]/g, '')
    const gtin = [8, 12, 13, 14].includes(gtinRaw.length) ? gtinRaw : ''
    const mpn = p.codigo_fabricante ? String(p.codigo_fabricante) : ''
    const identifiers = [
      ...(gtin ? [`<g:gtin>${gtin}</g:gtin>`] : []),
      ...(mpn ? [`<g:mpn>${mpn}</g:mpn>`] : []),
      ...(!gtin && !mpn ? ['<g:identifier_exists>false</g:identifier_exists>'] : []),
    ].join('')
    return `<item>
      <g:id>${p.id}</g:id>
      <g:title><![CDATA[${p.nombre} — Lentes de Contacto RD]]></g:title>
      <g:description><![CDATA[${desc}]]></g:description>
      <g:link>${BASE}/producto/${slug}</g:link>
      <g:image_link>${p.imagen_url ?? BASE + '/icon-512.png'}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>${(p.stock ?? 0) > 0 ? 'in stock' : 'out of stock'}</g:availability>
      <g:price>${Number(p.precio ?? 0).toFixed(2)} DOP</g:price>
      <g:brand><![CDATA[${p.marca}]]></g:brand>
      ${identifiers}
      <g:google_product_category>${categoriaGoogle}</g:google_product_category>
      <g:product_type><![CDATA[Salud > Óptica > ${tipo}]]></g:product_type>
      <!-- Tarifas y plazos de envío se configuran en Merchant Center por zona; no declarar una tarifa plana incorrecta. -->
      <g:shipping_label>DO-standard</g:shipping_label>
      <g:return_policy_label>standard-return-policy</g:return_policy_label>
      <g:custom_label_0>${p.tipo ?? 'lente'}</g:custom_label_0>
      <g:custom_label_1>${p.marca}</g:custom_label_1>
      ${p.tipo === 'color' && p.colores_disponibles?.length ? `<g:color><![CDATA[${
        // Google requiere colores base estándar — máximo 40 chars, máximo 3 colores separados por /
        (p.colores_disponibles as string[])
          .map((c: string) => c.replace('Brilliant ', '').replace('Gemstone ', '').replace('Sterling ', '').replace('Pure ', '').replace('True ', ''))
          .filter((c: string, i: number, arr: string[]) => arr.indexOf(c) === i) // deduplicar
          .slice(0, 3)
          .join('/')
      }]]></g:color>` : ''}
    </item>`
  }).join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>ContactGo — Lentes de Contacto RD</title>
    <g:merchant_id>5786261428</g:merchant_id>
    <link>${BASE}</link>
    <description>Catálogo de lentes de contacto en República Dominicana</description>
    ${items}
  </channel>
</rss>`

  return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } })
}
