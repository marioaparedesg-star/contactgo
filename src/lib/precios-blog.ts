import { cache } from 'react'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'

export type BlogProduct = {
  nombre: string; slug: string; precio: number; marca: string | null; tipo: string | null
  descripcion: string | null; colores_disponibles: string[] | null
  reemplazo: string | null; contenido: string | null
}

export const getBlogProduct = cache(async (slug: string): Promise<BlogProduct | null> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !anonKey) return null
  const sb = createSupabaseClient(url, anonKey, { auth: { autoRefreshToken: false, persistSession: false } })
  const { data, error } = await sb.from('products')
    .select('nombre,slug,precio,marca,tipo,descripcion,colores_disponibles,reemplazo,contenido')
    .eq('slug', slug).eq('activo', true).or('archivado.is.null,archivado.eq.false').maybeSingle()
  if (error || !data || !Number.isFinite(Number(data.precio))) return null
  return { ...data, precio: Number(data.precio) } as BlogProduct
})

export function formatBlogPrice(value: number): string {
  return 'RD$' + new Intl.NumberFormat('es-DO', { maximumFractionDigits: 0 }).format(value)
}
