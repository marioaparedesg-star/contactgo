// Fuente única de precios: la base de productos (catálogo).
// Cualquier página que muestre un precio debe usar esta función, no escribirlo a mano.
// La lectura usa cliente anónimo (sin cookies) y revalidación, para que los precios se
// actualicen en vivo al cambiar el catálogo sin sacrificar rendimiento.
import { createClient } from '@supabase/supabase-js'

export type PrecioProducto = { slug: string; nombre: string; precio: number; precio_anterior: number | null }

export async function getPrecioPorSlug(slug: string): Promise<PrecioProducto | null> {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  const { data, error } = await sb.from('products')
    .select('slug,nombre,precio,precio_anterior').eq('slug', slug).eq('activo', true).maybeSingle()
  if (error || !data) return null
  return { slug: data.slug, nombre: data.nombre, precio: Number(data.precio), precio_anterior: data.precio_anterior == null ? null : Number(data.precio_anterior) }
}

export function formatoRD(n: number): string {
  return 'RD$' + Math.round(n).toLocaleString('es-DO')
}
