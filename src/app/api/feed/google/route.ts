export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSb() { return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!) }
const BASE = 'https://www.contactgo.net'

export async function GET() {
  const { data: products } = await getSb()
    .from('products').select('*').eq('activo', true).gt('stock', 0).order('nombre')

  const items = (products ?? []).filter(p => Boolean(p.imagen_url && p.nombre && p.precio)).map(p => {
    // Sanitizar slug: remover caracteres no-ASCII que causan 404 en Next.js
    const rawSlug = p.slug ?? p.id
    const slug = rawSlug
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quitar diacríticos
      .replace(/[^a-z0-9\-]/gi, '-')                    // no-ASCII → guión
      .replace(/-+/g, '-')                               // guiones dobles → uno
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
    const gtin = p.ean ?? p.upc ?? ''
    const mpn = p.mpn ?? ''
    return `<item>
      <g:id>${p.id}</g:id>
      <g:title><![CDATA[${p.nombre} — Lentes de Contacto RD]]></g:title>
      <g:description><![CDATA[${desc}]]></g:description>
      <g:link>${BASE}/producto/${slug}</g:link>
      <g:image_link>${p.imagen_url}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>${(p.stock ?? 0) > 0 ? 'in stock' : 'out of stock'}</g:availability>
      <g:price>${Number(p.precio).toFixed(2)} DOP</g:price>
      <g:brand><![CDATA[${p.marca}]]></g:brand>
      ${mpn ? `<g:mpn>${mpn}</g:mpn>` : ''}
      ${gtin ? `<g:gtin>${gtin}</g:gtin>` : ''}
      <g:google_product_category>2271</g:google_product_category>
      <g:product_type><![CDATA[Salud > Óptica > ${tipo}]]></g:product_type>
      <g:shipping_label>${p.tipo ?? 'lente'}</g:shipping_label>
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
    <link>${BASE}</link>
    <description>Catálogo de lentes de contacto en República Dominicana</description>
    ${items}
  </channel>
</rss>`

  return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } })
}
