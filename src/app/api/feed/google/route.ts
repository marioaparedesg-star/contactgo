export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSb() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

const BASE = 'https://www.contactgo.net'

function escapeXml(value: unknown): string {
  const entities: Record<string, string> = {
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;',
  }
  return String(value ?? '').replace(/[<>&"']/g, (char) => entities[char] ?? char)
}

// CDATA evita tener que escapar texto descriptivo; se divide si el contenido
// contiene el terminador reservado de CDATA.
function cdata(value: unknown): string {
  return `<![CDATA[${String(value ?? '').replace(/]]>/g, ']]]]><![CDATA[>')}]]>`
}

function absoluteUrl(value: string | null | undefined): string {
  if (!value) return `${BASE}/icon-512.png`
  try {
    return new URL(value, BASE).toString()
  } catch {
    return `${BASE}/icon-512.png`
  }
}

// Google exige GTIN numérico de longitud válida y dígito de control correcto.
// Nunca convertir SKU internos ni generar identificadores de fabricante.
function normalizeGtin(value: unknown): string | null {
  const digits = String(value ?? '').replace(/[^0-9]/g, '')
  if (![8, 12, 13, 14].includes(digits.length)) return null

  const data = digits.slice(0, -1)
  let sum = 0
  let weight = 3
  for (let i = data.length - 1; i >= 0; i--) {
    sum += Number(data[i]) * weight
    weight = weight === 3 ? 1 : 3
  }
  const expected = (10 - (sum % 10)) % 10
  if (expected !== Number(digits[digits.length - 1])) return null

  // No publicar códigos restringidos/de uso interno ni cupones como GTIN.
  if (digits.startsWith('02') || digits.startsWith('04') ||
      digits.startsWith('2') || digits.startsWith('98') || digits.startsWith('99')) {
    return null
  }
  return digits
}

function mapGoogleCategory(tipo: string): number {
  if (tipo === 'solucion') return 6509 // Contact Lens Solution
  if (tipo === 'gota') return 2922 // Eye Drops & Lubricants
  return 2923 // Contact Lenses
}

function mapProductType(tipo: string): string {
  switch (tipo) {
    case 'esferico': return 'Lentes Esféricos'
    case 'torico': return 'Lentes Tóricos'
    case 'multifocal':
    case 'multifocal_torico': return 'Lentes Multifocales'
    case 'color': return 'Lentes de Color'
    case 'solucion': return 'Solución para Lentes'
    case 'gota': return 'Gotas Oftálmicas'
    default: return 'Productos para Salud Visual'
  }
}

export async function GET() {
  try {
    const { data: products, error } = await getSb()
      .from('products')
      .select('*')
      .eq('activo', true)
      .gt('stock', 0)
      .or('archivado.is.null,archivado.eq.false')
      .order('nombre')

    if (error) {
      console.error('[Google Merchant Feed]', error.message)
      return new NextResponse('Feed no disponible', { status: 503 })
    }

    const items = (products ?? []).map((p) => {
      const rawSlug = p.slug ?? p.id
      const slug = String(rawSlug)
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9-]/gi, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')

      const tipo = mapProductType(p.tipo)
      const description = (p.descripcion ?? `${tipo} ${p.marca ?? ''} en República Dominicana.`).slice(0, 5000)
      const gtin = [p.gtin, p.ean, p.upc].map(normalizeGtin).find(Boolean) ?? null
      const imageUrl = absoluteUrl(p.imagen_url)
      const productUrl = `${BASE}/producto/${encodeURIComponent(slug)}`
      const price = Number(p.precio)

      const color = p.tipo === 'color' && Array.isArray(p.colores_disponibles)
        ? p.colores_disponibles
            .map((value: string) => String(value)
              .replace('Brilliant ', '')
              .replace('Gemstone ', '')
              .replace('Sterling ', '')
              .replace('Pure ', '')
              .replace('True ', '')
              .trim())
            .filter((value: string, index: number, values: string[]) => value && values.indexOf(value) === index)
            .slice(0, 3)
            .join('/')
        : ''

      return `<item>
        <g:id>${escapeXml(p.id)}</g:id>
        <g:title>${cdata(p.nombre)}</g:title>
        <g:description>${cdata(description)}</g:description>
        <g:link>${escapeXml(productUrl)}</g:link>
        <g:image_link>${escapeXml(imageUrl)}</g:image_link>
        <g:condition>new</g:condition>
        <g:availability>in stock</g:availability>
        <g:price>${price.toFixed(2)} DOP</g:price>
        <g:brand>${cdata(p.marca)}</g:brand>
        ${gtin ? `<g:gtin>${gtin}</g:gtin>` : ''}
        <g:google_product_category>${mapGoogleCategory(p.tipo)}</g:google_product_category>
        <g:product_type>${cdata(`Salud > Óptica > ${tipo}`)}</g:product_type>
        <g:custom_label_0>${escapeXml(p.tipo ?? 'lente')}</g:custom_label_0>
        <g:custom_label_1>${escapeXml(p.marca ?? '')}</g:custom_label_1>
        ${color ? `<g:color>${cdata(color)}</g:color>` : ''}
      </item>`
    }).join('\n')

    // Los gastos de envío y sus excepciones por zona/umbral se administran
    // en Merchant Center. No enviar una tarifa plana de RD$200 que contradice
    // la web (RD$250 Gran Santo Domingo / RD$350 interior / gratis desde RD$8,000).
    // Google no ofrece tarifas de envío por áreas personalizadas para RD.
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>ContactGo — Lentes de Contacto RD</title>
    <link>${BASE}</link>
    <description>Catálogo de lentes de contacto y cuidado visual en República Dominicana</description>
    ${items}
  </channel>
</rss>`

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  } catch (err: any) {
    console.error('[Google Merchant Feed]', err?.message ?? err)
    return new NextResponse('Error generando el feed', { status: 500 })
  }
}
