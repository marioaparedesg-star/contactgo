import { getBlogProduct, formatBlogPrice } from '@/lib/precios-blog'

export default async function BlogCatalogPrice({ slug }: { slug: string }) {
  const product = await getBlogProduct(slug)
  return product ? <>{formatBlogPrice(product.precio)}</> : <>Consultar precio vigente</>
}
