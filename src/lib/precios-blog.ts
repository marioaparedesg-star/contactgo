import { createClient } from '@supabase/supabase-js'

/**
 * Consulta los precios vigentes directamente en el catálogo público de Supabase.
 * Las guías de precios deben usar esta función en lugar de escribir importes a mano.
 */
export async function getPreciosActuales(slugs: string[]): Promise<Record<string, number>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key || slugs.length === 0) return {}

  const sb = createClient(url, key)
  const { data, error } = await sb
    .from('products')
    .select('slug, precio')
    .in('slug', slugs)
    .eq('activo', true)

  if (error) {
    console.error('[precios-blog] No fue posible consultar precios del catálogo:', error.message)
    return {}
  }

  return Object.fromEntries((data ?? []).map((product: any) => [
    product.slug,
    Number(product.precio),
  ]))
}

export function formatPrecio(precio: number | null | undefined): string {
  return typeof precio === 'number' && Number.isFinite(precio)
    ? `RD$${precio.toLocaleString('es-DO')}`
    : 'Consultar precio'
}
