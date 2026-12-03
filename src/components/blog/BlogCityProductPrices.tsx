import Link from 'next/link'
import { getBlogProduct, formatBlogPrice, type BlogProduct } from '@/lib/precios-blog'

export default async function BlogCityProductPrices({ slugs }: { slugs: string[] }) {
  const uniqueSlugs = [...new Set(slugs.filter(Boolean))]
  const products = (await Promise.all(uniqueSlugs.map(getBlogProduct)))
    .filter((product): product is BlogProduct => product !== null)

  if (!products.length) {
    return <p className="rounded-xl border border-gray-100 p-4 text-sm text-gray-600">Consulta el catálogo para ver los productos, precios y disponibilidad actuales.</p>
  }

  return (
    <div className="space-y-2">
      {products.map((product) => (
        <Link key={product.slug} href={`/producto/${product.slug}`}
          className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 transition-colors hover:border-teal-200 hover:bg-teal-50/20">
          <div>
            <p className="text-sm font-semibold text-gray-900">{product.nombre}</p>
            <p className="text-xs text-gray-500">{product.contenido ?? product.reemplazo ?? 'Consulta la ficha del producto'}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-black text-gray-900">{formatBlogPrice(product.precio)}</p>
            <p className="text-[11px] font-semibold text-teal-700">Ver producto</p>
          </div>
        </Link>
      ))}
      <p className="pt-1 text-xs text-gray-500">Precios consultados directamente del catálogo vigente de ContactGo.</p>
    </div>
  )
}
