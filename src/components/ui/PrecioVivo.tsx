// Muestra el precio actual de un producto leído del catálogo (fuente única).
// Uso en páginas de servidor: <PrecioVivo slug="biofinity-lentes-contacto-mensuales-coopervision-dominicana" />
import { getPrecioPorSlug, formatoRD } from '@/lib/precios-catalogo'

export default async function PrecioVivo({ slug, className }: { slug: string; className?: string }) {
  const p = await getPrecioPorSlug(slug)
  if (!p) return <span className={className}>Consultar precio</span>
  return <span className={className}>{formatoRD(p.precio)}</span>
}
