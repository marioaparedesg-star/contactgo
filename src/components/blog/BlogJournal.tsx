"use client"

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

type BlogProduct = { id: string; nombre: string; slug: string; marca: string | null; precio: number | string; imagen_url: string | null; tipo: string | null }

type BlogPost = {
  slug: string
  titulo: string
  desc: string
  emoji: string
  cat: string
  mins: number
  fecha: string
  hot?: boolean
}

const PAGE_SIZE = 24
const CATEGORY_ORDER = [
  'Todos', 'Guías', 'Comparativas', 'Salud ocular', 'Precios', 'Educación',
  'Cuidado', 'Compra', 'Soluciones', 'Astigmatismo', 'Presbicia', 'Color',
  'Consejos', 'Entrega', 'Para turistas', 'Compra segura',
]

const CATEGORY_STYLE: Record<string, string> = {
  'Guías': 'bg-[#EEF2F8] text-[#002455]',
  'Comparativas': 'bg-[#E6FBFB] text-[#016A6D]',
  'Salud ocular': 'bg-slate-100 text-slate-700',
  'Precios': 'bg-[#EEF2F8] text-[#002455]',
  'Educación': 'bg-[#E6FBFB] text-[#016A6D]',
  'Cuidado': 'bg-slate-100 text-slate-700',
  'Compra': 'bg-[#E6FBFB] text-[#016A6D]',
  'Soluciones': 'bg-[#EEF2F8] text-[#002455]',
  'Entrega': 'bg-slate-100 text-slate-700',
}

function categoryClass(category: string) {
  return CATEGORY_STYLE[category] ?? 'bg-slate-100 text-slate-700'
}

function formatDate(value: string) {
  const date = new Date(value + 'T12:00:00')
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('es-DO', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

function productForPost(post: BlogPost, products: BlogProduct[]) {
  const text = (post.slug + ' ' + post.titulo + ' ' + post.cat).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const scored = products.map((product) => {
    const source = (product.nombre + ' ' + product.marca + ' ' + product.slug).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    const words = source.split(/[^a-z0-9]+/).filter((word) => word.length > 3 && !['lentes','lente','contacto','contact','republica','dominicana','precio','comparacion','guia','rd'].includes(word))
    let score = words.reduce((sum, word) => sum + (text.includes(word) ? (word.length > 5 ? 3 : 1) : 0), 0)
    if (/astigmatismo|toric|torico/.test(text) && product.tipo === 'torico') score += 4
    if (/multifocal|presbicia/.test(text) && product.tipo === 'multifocal') score += 4
    if (/color|colores/.test(text) && product.tipo === 'color') score += 4
    if (/solucion|gotas|peroxido/.test(text) && product.tipo === 'solucion') score += 4
    if (/diario|diarios|1.day/.test(text) && /diari|1.day/.test(source)) score += 3
    return { product, score }
  }).filter((item) => item.product.imagen_url && item.score > 0).sort((a, b) => b.score - a.score)
  if (scored[0]) return scored[0].product
  const fallbackType = /astigmatismo|toric|torico/.test(text) ? 'torico'
    : /multifocal|presbicia/.test(text) ? 'multifocal'
    : /color|colores/.test(text) ? 'color'
    : /solucion|gotas/.test(text) ? 'solucion' : 'esferico'
  return products.find((product) => product.tipo === fallbackType && product.imagen_url) ?? null
}

export default function BlogJournal({ posts, products = [] }: { posts: BlogPost[]; products?: BlogProduct[] }) {
  const sortedPosts = useMemo(() => [...posts].sort((a, b) => b.fecha.localeCompare(a.fecha)), [posts])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todos')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const categories = useMemo(() => {
    const available = new Set(sortedPosts.map((post) => post.cat))
    return CATEGORY_ORDER.filter((item) => item === 'Todos' || available.has(item))
      .concat([...available].filter((item) => !CATEGORY_ORDER.includes(item)).sort())
  }, [sortedPosts])

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('es')
    return sortedPosts.filter((post) => {
      const matchesCategory = category === 'Todos' || post.cat === category
      const searchable = [post.titulo, post.desc, post.cat, post.slug].join(' ').toLocaleLowerCase('es')
      return matchesCategory && (!term || searchable.includes(term))
    })
  }, [sortedPosts, query, category])

  const featured = sortedPosts.find((post) => post.hot && post.cat !== 'Entrega') ?? sortedPosts[0]
  const popular = sortedPosts.filter((post) => post.hot && post.slug !== featured?.slug && post.cat !== 'Entrega').slice(0, 3)
  const visible = filtered.slice(0, visibleCount)
  const hasFilters = query.trim().length > 0 || category !== 'Todos'

  function changeCategory(next: string) {
    setCategory(next)
    setVisibleCount(PAGE_SIZE)
  }

  function changeQuery(next: string) {
    setQuery(next)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <main className="min-h-screen bg-[#f7f9fc] pb-20">
      <section className="relative overflow-hidden bg-[#002455] text-white">
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-[#01b2b7]" />
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#33DDDF]">ContactGo Journal</span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">Conocimiento que te acompaña</span>
          </div>
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
            <div className="max-w-3xl">
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.65rem]">
                Mira el mundo con más claridad.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Guías, comparativas y consejos para conocer mejor tus lentes de contacto y cuidar tu salud visual.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-white/75">
                <span>{posts.length} artículos y guías</span>
                <span>Información para República Dominicana</span>
                <span>Contenido fácil de consultar</span>
              </div>
            </div>
            <div className="hidden rounded-2xl border border-white/20 p-6 lg:block">
              <div className="flex h-36 items-center justify-center text-[#01B2B7]">
                <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 16.5c8-3 16-1.8 24 3.5v29c-8-5.3-16-6.5-24-3.5v-29Z" />
                  <path d="M56 16.5c-8-3-16-1.8-24 3.5v29c8-5.3 16-6.5 24-3.5v-29Z" />
                  <path d="M15 25c4-.7 8 .1 12 2.3M15 32c4-.7 8 .1 12 2.3M49 25c-4-.7-8 .1-12 2.3M49 32c-4-.7-8 .1-12 2.3" />
                </svg>
              </div>
              <p className="mt-4 text-sm font-semibold">Tu guía para elegir mejor</p>
              <p className="mt-1 text-xs leading-5 text-white/70">Información clara sobre tipos, marcas, cuidados y compras.</p>
            </div>
          </div>
          <form className="mt-9 flex max-w-2xl items-center gap-3 rounded-xl border border-slate-200 bg-white p-2" onSubmit={(event) => { event.preventDefault(); document.getElementById('blog-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>
            <svg aria-hidden="true" className="ml-3 h-5 w-5 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            <input
              aria-label="Buscar artículos"
              className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0"
              placeholder="Busca una marca, un producto o una pregunta..."
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
            />
            {query && <button type="button" onClick={() => changeQuery('')} className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100">Limpiar</button>}
            <button type="submit" className="rounded-xl bg-[#01B2B7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#018E92]">Buscar</button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {!hasFilters && featured && (
          <section className="relative -mt-6 grid overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[1.05fr_.95fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#E6FBFB] px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-[#016A6D]">Selección editorial</span>
                <span className="text-xs text-slate-400">{featured.mins} min de lectura</span>
              </div>
              <h2 className="mt-5 max-w-xl text-2xl font-semibold leading-tight tracking-tight text-[#002455] sm:text-3xl"><Link href={'/blog/' + featured.slug} className="transition-colors hover:text-[#018E92] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01b2b7]">{featured.titulo}</Link></h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">{featured.desc}</p>
              <div className="mt-7">
                <Link href={'/blog/' + featured.slug} className="inline-flex items-center gap-2 rounded-xl bg-[#002455] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#00366f]">
                  Leer artículo <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="relative flex min-h-56 items-center justify-center overflow-hidden border-t border-slate-200 bg-[#F7F9FC] p-10 md:min-h-[330px] md:border-l md:border-t-0">
              <Link href={'/blog/' + featured.slug} aria-label={'Leer artículo: ' + featured.titulo} className="relative z-10 flex w-full cursor-pointer items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01b2b7]">
                {productForPost(featured, products)?.imagen_url ? (
                  <div className="relative h-56 w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white p-5">
                    <Image src={productForPost(featured, products)!.imagen_url!} alt={productForPost(featured, products)!.nombre} fill unoptimized sizes="(max-width: 1024px) 90vw, 360px" className="object-contain p-5" />
                  </div>
                ) : <div className="flex h-48 w-full max-w-sm items-center justify-center rounded-xl border border-slate-200 bg-white text-[#002455]">
                  <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="32" cy="32" r="21" />
                    <circle cx="32" cy="32" r="10" />
                    <path d="M32 11v5M53 32h-5M32 53v-5M11 32h5" />
                  </svg>
                </div>}
              </Link>
              <span className="absolute bottom-5 right-6 text-[10px] font-bold uppercase tracking-[.22em] text-[#002455]">CONTACTGO JOURNAL</span>
            </div>
          </section>
        )}

        {!hasFilters && popular.length > 0 && (
          <section className="py-12 sm:py-14">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#018E92]">Para empezar</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#002455] sm:text-2xl">Artículos populares</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {popular.map((post) => (
                <Link key={post.slug} href={'/blog/' + post.slug} className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#01B2B7]">
                  <div className="flex items-center justify-between gap-3">
                    <span className={'rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ' + categoryClass(post.cat)}>{post.cat}</span>
                    <span className="text-xs text-slate-400">{post.mins} min</span>
                  </div>
                  <h3 className="mt-5 line-clamp-2 text-base font-semibold leading-snug text-[#002455] group-hover:text-[#018E92]">{post.titulo}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{post.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#018E92]">Leer artículo <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="blog-results" className="scroll-mt-8 pb-10">
          <div className="mb-6 border-b border-slate-200 pb-5">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#018E92]">Biblioteca de contenido</p>
            <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#002455] sm:text-2xl">{hasFilters ? 'Resultados' : 'Explora todos los artículos'}</h2>
                <p className="mt-1 text-sm text-slate-500">{filtered.length} {filtered.length === 1 ? 'artículo disponible' : 'artículos disponibles'}</p>
              </div>
              {hasFilters && <button onClick={() => { setQuery(''); changeCategory('Todos') }} className="text-xs font-semibold text-[#018E92] hover:underline">Limpiar filtros</button>}
            </div>
          </div>

          <div className="-mx-5 mb-7 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="flex min-w-max gap-2 pb-1">
              {categories.map((item) => {
                const active = category === item
                return (
                  <button key={item} type="button" onClick={() => changeCategory(item)} aria-pressed={active}
                    className={'rounded-full border px-4 py-2 text-xs font-semibold transition ' + (active ? 'border-[#002455] bg-[#002455] text-white shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-[#8fd8d9] hover:text-[#016A6D]')}>
                    {item}
                  </button>
                )
              })}
            </div>
          </div>

          {visible.length > 0 ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((post) => (
                  <article key={post.slug} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#01B2B7]">
                    {productForPost(post, products)?.imagen_url && <Link href={'/blog/' + post.slug} aria-label={'Leer artículo: ' + post.titulo} className="relative block aspect-[16/9] overflow-hidden bg-[#F7F9FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01b2b7]">
                      <Image src={productForPost(post, products)!.imagen_url!} alt={productForPost(post, products)!.nombre} fill unoptimized sizes="(max-width: 768px) 90vw, 33vw" className="object-contain p-4 transition-transform duration-300 hover:scale-[1.04]" />
                    </Link>}
                    <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className={'rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ' + categoryClass(post.cat)}>{post.cat}</span>
                      <span className="text-[11px] text-slate-400">{post.mins} min</span>
                    </div>
                    <div className="mt-5 flex flex-1 flex-col">
                      <h3 className="line-clamp-3 text-base font-semibold leading-snug tracking-tight text-[#002455] group-hover:text-[#018E92]"><Link href={'/blog/' + post.slug} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01b2b7]">{post.titulo}</Link></h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{post.desc}</p>
                      {(() => { const related = productForPost(post, products); return related ? <Link href={"/producto/" + related.slug} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#018E92] hover:underline">Ver {related.nombre} · RD${Number(related.precio).toLocaleString("es-DO")}</Link> : null })()}
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-[11px] text-slate-400">{formatDate(post.fecha)}</span>
                        <Link href={'/blog/' + post.slug} className="inline-flex items-center gap-1 text-xs font-bold text-[#018E92] hover:text-[#016A6D]">Leer más <span aria-hidden="true">→</span></Link>
                      </div>
                    </div>
                    </div>
                  </article>
                ))}
              </div>
              {visibleCount < filtered.length && (
                <div className="mt-9 text-center">
                  <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="rounded-xl border border-[#002455]/20 bg-white px-6 py-3 text-sm font-semibold text-[#002455] shadow-sm transition hover:border-[#01b2b7] hover:bg-[#effafa]">
                    Cargar más artículos ({filtered.length - visibleCount} restantes)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#002455]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#002455]">No encontramos artículos</h3>
              <p className="mt-2 text-sm text-slate-500">Prueba con otra palabra o selecciona una categoría diferente.</p>
              <button type="button" onClick={() => { setQuery(''); changeCategory('Todos') }} className="mt-5 text-sm font-semibold text-[#018E92] hover:underline">Ver todos los artículos</button>
            </div>
          )}
        </section>

        <section className="overflow-hidden rounded-3xl bg-[#002455] px-6 py-9 text-center text-white sm:px-10">
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#33DDDF]">ContactGo</p>
          <h2 className="mx-auto mt-3 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">La información te ayuda a elegir. Nosotros te ayudamos a encontrarlo.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/75">Explora nuestro catálogo especializado y consulta las opciones disponibles según tu receta.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/catalogo" className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#002455] transition hover:bg-[#F7F9FC]">Explorar catálogo</Link>
            <Link href="/receta" className="rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Consultar mi receta</Link>
          </div>
        </section>
      </div>
    </main>
  )
}
