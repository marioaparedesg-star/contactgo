import { createClient } from '@supabase/supabase-js'
import Script from 'next/script'
import BlogRelatedProducts from '@/components/blog/BlogRelatedProducts'

export const revalidate = 600

type BlogProduct = {
  id: string
  nombre: string
  slug: string
  marca: string | null
  precio: number | string
  imagen_url: string | null
  tipo: string | null
}

async function getBlogProducts(): Promise<BlogProduct[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return []

  try {
    const supabase = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    })

    const { data, error } = await supabase
      .from('products')
      .select('id,nombre,slug,marca,precio,imagen_url,tipo')
      .eq('activo', true)
      .or('archivado.is.null,archivado.eq.false')
      .order('nombre', { ascending: true })
      .limit(100)

    if (error) {
      console.error('[blog] No se pudieron cargar productos relacionados:', error.message)
      return []
    }

    return (data ?? []) as BlogProduct[]
  } catch (cause) {
    // Los productos relacionados son contenido complementario: un fallo de
    // red/Supabase no debe impedir que se rendericen los artículos del blog.
    console.error(
      '[blog] Fallo inesperado al cargar productos relacionados:',
      cause instanceof Error ? cause.message : cause,
    )
    return []
  }
}

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const products = await getBlogProducts()
  return <><Script id="contactgo-adsense" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9458553818654665" crossOrigin="anonymous" strategy="afterInteractive" />{children}<BlogRelatedProducts products={products} /></>
}
