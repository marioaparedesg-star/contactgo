'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { Calculator, Search, X, Save, CheckCircle2, AlertCircle, Package, Percent, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

type Product = {
  id: string; nombre: string; marca: string | null; tipo: string | null
  precio: number; costo: number | null; activo: boolean
}
type PricingSettings = {
  product_id: string; costo_suplidor: number; costo_transportacion: number
  costo_transferencia: number; tasa_dgii: number; margen_ganancia: number; tasa_azul: number
}
const DEFAULTS = (p: Product): PricingSettings => ({
  product_id: p.id, costo_suplidor: Number(p.costo || 0), costo_transportacion: 0,
  costo_transferencia: 0, tasa_dgii: 18, margen_ganancia: 0, tasa_azul: 7,
})
const money = (n: number) => 'RD$' + Math.round(n || 0).toLocaleString('es-DO', { maximumFractionDigits: 0 })
const numberValue = (v: string) => v === '' ? 0 : Math.max(0, Number(v) || 0)

export default function AdminAjustePrecios() {
  const sb = createClient()
  const [products, setProducts] = useState<Product[]>([])
  const [settings, setSettings] = useState<Record<string, PricingSettings>>({})
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [form, setForm] = useState<PricingSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [applying, setApplying] = useState(false)

  const load = async () => {
    setLoading(true)
    const [p, s] = await Promise.all([
      sb.from('products').select('id,nombre,marca,tipo,precio,costo,activo').order('nombre'),
      sb.from('product_pricing_settings').select('*')
    ])
    if (p.error) { toast.error('No se pudieron cargar los productos'); setLoading(false); return }
    if (s.error) { toast.error('No se pudieron cargar los ajustes de costos'); setLoading(false); return }
    const rows = (p.data ?? []) as Product[]
    setProducts(rows)
    const map: Record<string, PricingSettings> = {}
    ;(s.data ?? []).forEach((row: any) => { map[row.product_id] = row as PricingSettings })
    setSettings(map)
    setLoading(false)
  }

  useEffect(() => { void load() }, [])

  const filtered = useMemo(() => products.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    (p.marca || '').toLowerCase().includes(search.toLowerCase())
  ), [products, search])

  const openEditor = (p: Product) => {
    setSelected(p)
    setForm(settings[p.id] ? { ...settings[p.id], costo_suplidor: Number(settings[p.id].costo_suplidor || p.costo || 0) } : DEFAULTS(p))
  }
  const update = (key: Exclude<keyof PricingSettings, 'product_id'>, value: string) => {
    if (!form) return
    setForm({ ...form, [key]: numberValue(value) })
  }

  const calc = useMemo(() => {
    if (!form) return null
    const base = form.costo_suplidor + form.costo_transportacion + form.costo_transferencia
    const dgii = base * form.tasa_dgii / 100
    const totalCost = base + dgii
    const profit = totalCost * form.margen_ganancia / 100
    const beforeAzul = totalCost + profit
    const azul = beforeAzul * form.tasa_azul / 100
    return { base, dgii, totalCost, profit, beforeAzul, azul, final: beforeAzul + azul }
  }, [form])

  const saveSettings = async (): Promise<boolean> => {
    if (!form || !selected) return false
    setSaving(true)
    const payload = { ...form, updated_at: new Date().toISOString() }
    const { error } = await sb.from('product_pricing_settings').upsert(payload, { onConflict: 'product_id' })
    setSaving(false)
    if (error) { console.error(error); toast.error('No se pudieron guardar los costos'); return false }
    const { error: productCostError } = await sb.from('products').update({ costo: form.costo_suplidor, updated_at: new Date().toISOString() }).eq('id', selected.id)
    if (productCostError) { console.error(productCostError); toast.error('Se guardó la configuración, pero no se pudo actualizar el costo de la ficha del producto'); return false }
    setSettings(prev => ({ ...prev, [selected.id]: form }))
    setProducts(prev => prev.map(p => p.id === selected.id ? { ...p, costo: form.costo_suplidor } : p))
    setSelected(prev => prev ? { ...prev, costo: form.costo_suplidor } : prev)
    toast.success('Costos guardados y sincronizados con la ficha del producto. El precio público no cambió.')
    return true
  }

  const applyPrice = async () => {
    if (!form || !selected || !calc) return
    if (!confirm('¿Actualizar el precio público de ' + selected.nombre + ' a ' + money(calc.final) + '? Esta acción sí modifica el precio del catálogo.')) return
    const settingsSaved = await saveSettings()
    if (!settingsSaved) return
    setApplying(true)
    const { error } = await sb.from('products').update({
      precio: Math.round(calc.final),
      // Mantener products.costo como costo editable del suplidor; no reemplazarlo por el costo total calculado.
      costo: Number(form.costo_suplidor || 0),
      updated_at: new Date().toISOString()
    }).eq('id', selected.id)
    setApplying(false)
    if (error) { console.error(error); toast.error('No se pudo actualizar el precio del producto'); return }
    setProducts(prev => prev.map(p => p.id === selected.id ? { ...p, precio: Math.round(calc.final), costo: Number(form.costo_suplidor || 0) } : p))
    setSelected(prev => prev ? { ...prev, precio: Math.round(calc.final), costo: Number(form.costo_suplidor || 0) } : prev)
    toast.success('Precio de venta actualizado en el catálogo')
  }



  return (
    <div className="mx-auto w-full max-w-7xl pb-12">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[#007f83]"><Calculator className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-wider">Gestión comercial</span></div>
          <h1 className="text-2xl font-bold text-slate-900">Ajuste de precios</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">Calcula el costo real y el precio de venta por producto. Guardar costos no modifica el precio publicado.</p>
        </div>
        <button onClick={() => void load()} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"><RefreshCw className="h-4 w-4" /> Actualizar</button>
      </div>

      <div className="mb-4 rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-900">
        <strong>Importante:</strong> los precios actuales se mantienen intactos. Solo cambian cuando pulses “Aplicar precio al catálogo”.
      </div>

      <div className="mb-4 flex max-w-md items-center gap-2 rounded-xl border border-slate-200 bg-white px-3">
        <Search className="h-4 w-4 text-slate-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar producto o marca..." className="w-full py-3 text-sm outline-none" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:grid-cols-[1fr_130px_130px_110px]">
          <span>Producto</span><span className="hidden sm:block">Costo registrado</span><span>Precio actual</span><span></span>
        </div>
        {loading ? <div className="p-10 text-center text-sm text-slate-500">Cargando productos...</div> : filtered.map(p => (
          <div key={p.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-0 sm:grid-cols-[1fr_130px_130px_110px]">
            <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{p.nombre}</p><p className="mt-0.5 text-xs text-slate-400">{p.marca || '—'} · {p.tipo || 'Sin tipo'}{!p.activo ? ' · Inactivo' : ''}<span className="sm:hidden"> · Costo: {money(Number(settings[p.id]?.costo_suplidor || p.costo || 0))}</span></p></div>
            <span className="hidden text-sm text-slate-500 sm:block">{money(Number(settings[p.id]?.costo_suplidor || p.costo || 0))}</span>
            <span className="whitespace-nowrap text-sm font-bold text-[#002455]">{money(Number(p.precio || 0))}</span>
            <button onClick={() => openEditor(p)} className="rounded-lg bg-[#002455] px-3 py-2 text-xs font-bold text-white hover:bg-[#00366f]">Editar costos</button>
          </div>
        ))}
        {!loading && filtered.length === 0 && <div className="p-10 text-center text-sm text-slate-500">No hay productos que coincidan con la búsqueda.</div>}
      </div>

      {selected && form && calc && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/55 p-0 sm:items-center sm:p-4" onMouseDown={e => { if (e.target === e.currentTarget) { setSelected(null); setForm(null) } }}>
          <section className="flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
            <header className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
              <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-widest text-[#00898e]">Calculadora de producto</p><h2 className="mt-1 truncate text-lg font-bold text-slate-900">{selected.nombre}</h2><p className="mt-0.5 text-xs text-slate-500">Precio público actual: {money(Number(selected.precio || 0))}</p></div>
              <button onClick={() => { setSelected(null); setForm(null) }} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </header>
            <div className="overflow-y-auto p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-600">Costo al suplidor</span>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white focus-within:border-[#01B2B7] focus-within:ring-2 focus-within:ring-[#01B2B7]/15">
                    <input type="text" inputMode="decimal" autoComplete="off" value={form.costo_suplidor === 0 ? '' : String(form.costo_suplidor)} onChange={e => update('costo_suplidor', e.target.value.replace(',', '.'))}
                      placeholder="0.00" className="w-full min-w-0 rounded-xl bg-transparent px-3 py-2.5 text-base font-semibold text-slate-900 outline-none" />
                    
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-600">Costo de transportación</span>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white focus-within:border-[#01B2B7] focus-within:ring-2 focus-within:ring-[#01B2B7]/15">
                    <input type="text" inputMode="decimal" autoComplete="off" value={form.costo_transportacion === 0 ? '' : String(form.costo_transportacion)} onChange={e => update('costo_transportacion', e.target.value.replace(',', '.'))}
                      placeholder="0.00" className="w-full min-w-0 rounded-xl bg-transparent px-3 py-2.5 text-base font-semibold text-slate-900 outline-none" />
                    
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-600">Costo de transferencia</span>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white focus-within:border-[#01B2B7] focus-within:ring-2 focus-within:ring-[#01B2B7]/15">
                    <input type="text" inputMode="decimal" autoComplete="off" value={form.costo_transferencia === 0 ? '' : String(form.costo_transferencia)} onChange={e => update('costo_transferencia', e.target.value.replace(',', '.'))}
                      placeholder="0.00" className="w-full min-w-0 rounded-xl bg-transparent px-3 py-2.5 text-base font-semibold text-slate-900 outline-none" />
                    
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-600">DGII</span>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white focus-within:border-[#01B2B7] focus-within:ring-2 focus-within:ring-[#01B2B7]/15">
                    <input type="text" inputMode="decimal" autoComplete="off" value={form.tasa_dgii === 0 ? '' : String(form.tasa_dgii)} onChange={e => update('tasa_dgii', e.target.value.replace(',', '.'))}
                      placeholder="0.00" className="w-full min-w-0 rounded-xl bg-transparent px-3 py-2.5 text-base font-semibold text-slate-900 outline-none" />
                    <span className="pr-3 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-600">Margen de ganancia</span>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white focus-within:border-[#01B2B7] focus-within:ring-2 focus-within:ring-[#01B2B7]/15">
                    <input type="text" inputMode="decimal" autoComplete="off" value={form.margen_ganancia === 0 ? '' : String(form.margen_ganancia)} onChange={e => update('margen_ganancia', e.target.value.replace(',', '.'))}
                      placeholder="0.00" className="w-full min-w-0 rounded-xl bg-transparent px-3 py-2.5 text-base font-semibold text-slate-900 outline-none" />
                    <span className="pr-3 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-600">Cargo de AZUL</span>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white focus-within:border-[#01B2B7] focus-within:ring-2 focus-within:ring-[#01B2B7]/15">
                    <input type="text" inputMode="decimal" autoComplete="off" value={form.tasa_azul === 0 ? '' : String(form.tasa_azul)} onChange={e => update('tasa_azul', e.target.value.replace(',', '.'))}
                      placeholder="0.00" className="w-full min-w-0 rounded-xl bg-transparent px-3 py-2.5 text-base font-semibold text-slate-900 outline-none" />
                    <span className="pr-3 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </label>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-800">Desglose del cálculo</h3><span className="text-[10px] text-slate-400">Montos en RD$</span></div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3"><span className="text-slate-500">Subtotal de costos directos</span><strong>{money(calc.base)}</strong></div>
                  <div className="flex justify-between gap-3"><span className="text-slate-500">DGII ({form.tasa_dgii}%)</span><strong>{money(calc.dgii)}</strong></div>
                  <div className="flex justify-between gap-3 border-t border-slate-200 pt-2"><span className="font-bold text-slate-700">Costo total</span><strong className="text-slate-900">{money(calc.totalCost)}</strong></div>
                  <div className="flex justify-between gap-3"><span className="text-slate-500">Ganancia ({form.margen_ganancia}%)</span><strong className="text-emerald-700">+{money(calc.profit)}</strong></div>
                  <div className="flex justify-between gap-3"><span className="text-slate-500">Precio antes de AZUL</span><strong>{money(calc.beforeAzul)}</strong></div>
                  <div className="flex justify-between gap-3"><span className="text-slate-500">AZUL ({form.tasa_azul}%)</span><strong>+{money(calc.azul)}</strong></div>
                  <div className="mt-2 flex items-center justify-between gap-3 border-t-2 border-[#002455] pt-3"><span className="font-bold text-[#002455]">Precio de venta final</span><strong className="text-xl font-black text-[#002455]">{money(calc.final)}</strong></div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><p>El DGII se calcula sobre los costos directos. La ganancia se calcula sobre el costo total y AZUL se suma al precio con ganancia. Puedes guardar estos datos sin modificar el precio actual.</p></div>
            </div>
            <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-white p-4 sm:flex-row sm:justify-between">
              <button onClick={() => { setSelected(null); setForm(null) }} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600">Cerrar</button>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button onClick={() => void saveSettings()} disabled={saving || applying} className="flex items-center justify-center gap-2 rounded-xl border border-[#002455] px-4 py-3 text-sm font-bold text-[#002455] disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Guardando...' : 'Guardar costos'}</button>
                <button onClick={() => void applyPrice()} disabled={saving || applying} className="flex items-center justify-center gap-2 rounded-xl bg-[#01B2B7] px-4 py-3 text-sm font-bold text-white disabled:opacity-50"><CheckCircle2 className="h-4 w-4" />{applying ? 'Aplicando...' : 'Aplicar precio al catálogo'}</button>
              </div>
            </footer>
          </section>
        </div>
      )}
    </div>
  )
}
