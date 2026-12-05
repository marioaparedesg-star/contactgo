import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const CAT = {
  gota:    '2922',
  solucion:'6509',
  default: '2923',
}

function getValidGtin(value: unknown): string {
  const raw = String(value ?? '').replace(/[^0-9]/g, '')
  if (![8, 12, 13, 14].includes(raw.length)) return ''
  const digits = raw.split('').map(Number)
  const check = digits.pop()!
  const sum = digits.reverse().reduce((total, digit, index) => total + digit * (index % 2 === 0 ? 3 : 1), 0)
  return check === (10 - (sum % 10)) % 10 ? raw : ''
}

function esc(s = '') {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
}

export async function GET() {
  const sb = await createServerSupabaseClient()
  const { data: products, error } = await sb
    .from('products')
    .select('id, nombre, slug, tipo, marca, fabricante_nombre, precio, descripcion, imagen_url, gtin, upc, codigo_fabricante, stock')
    .eq('activo', true)
    .or('archivado.is.null,archivado.eq.false')
    .order('tipo')

  if (error || !products) return new NextResponse('Error', { status: 500 })

  const BASE = 'https://www.contactgo.net'

  const items = products.map(p => {
    const cat   = CAT[p.tipo as keyof typeof CAT] ?? CAT.default
    const stock = (p.stock ?? 0) > 0 ? 'in stock' : 'out of stock'
    const price = `${parseFloat(p.precio || '0').toFixed(2)} DOP`
    const desc  = esc((p.descripcion || p.nombre).substring(0, 5000))
    const img   = p.imagen_url ? (p.imagen_url.startsWith('http') ? p.imagen_url : `${BASE}${p.imagen_url.startsWith('/') ? '' : '/'}${p.imagen_url}`) : `${BASE}/og-image.png`
    const brand = esc(p.marca || p.fabricante_nombre || 'ContactGo')

    const gtin = getValidGtin(p.gtin ?? p.upc)
    const gtinLine = gtin ? `\\n      <g:gtin>${gtin}</g:gtin>` : ''
    const mpnLine = p.codigo_fabricante ? `\\n      <g:mpn>${esc(p.codigo_fabricante)}</g:mpn>` : ''
    const identifierLine = !gtin && !p.codigo_fabricante ? `\\n      <g:identifier_exists>no</g:identifier_exists>` : ''

    return `
    <item>
      <g:id>${esc(p.id)}</g:id>
      <g:title>${esc(p.nombre)}</g:title>
      <g:description>${desc}</g:description>
      <g:link>${BASE}/producto/${esc(p.slug)}</g:link>
      <g:image_link>${esc(img)}</g:image_link>
      <g:availability>${stock}</g:availability>
      <g:price>${price}</g:price>
      <g:brand>${brand}</g:brand>
      <g:condition>new</g:condition>
      <g:google_product_category>${cat}</g:google_product_category>
      <g:product_type>${esc(p.tipo)}</g:product_type>${gtinLine}${mpnLine}${identifierLine}${identifierLine}
      <g:shipping_label>DO-standard</g:shipping_label>
    </item>`
  }).join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>ContactGo — Lentes de Contacto República Dominicana</title>
    <link>${BASE}</link>
    <description>Catálogo oficial de lentes de contacto y productos ópticos ContactGo</description>${items}
  </channel>
</rss>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
