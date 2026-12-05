'use client'
import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase'
import type { Product } from '@/types'
import { Plus, Edit, Trash2, Search, Eye, AlertTriangle, Download, Upload, X } from 'lucide-react'
import Image from 'next/image'
import toast from 'react-hot-toast'

const TIPOS = ['esferico','torico','multifocal','color','solucion','gota'] as const
const VARIANT_TYPES = ['esferico','torico','multifocal','color'] as const
const SUBCATS = ['Diario','Quincenal','Mensual','Color','Multiproposito','Peroxido','Lagrima artificial','Otro']

function parseCsvRows(input: string): string[][] {
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (char === '"') {
        quoted = false
      } else {
        field += char
      }
      continue
    }

    if (char === '"' && field.length === 0) {
      quoted = true
    } else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char.charCodeAt(0) === 10) {
      row.push(field.charCodeAt(field.length - 1) === 13 ? field.slice(0, -1) : field)
      if (row.some(value => value.trim() !== '')) rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }

  row.push(field.charCodeAt(field.length - 1) === 13 ? field.slice(0, -1) : field)
  if (row.some(value => value.trim() !== '')) rows.push(row)
  return rows
}

export default function AdminProductos() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [importing, setImporting] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState({ nombre:'', marca:'', precio:'', costo:'', stock:'', stock_minimo:'5', tipo:'esferico' as typeof TIPOS[number], subcategoria:'', sku:'', descripcion:'' })

  const sb = createClient()

  const load = async () => {
    const [{ data, error }, { data: costs, error: costError }] = await Promise.all([
      sb.from('products').select('*').order('tipo').order('nombre'),
      sb.from('product_costs').select('product_id,costo_promedio'),
    ])
    if (error) {
      console.error('[admin/productos] Error cargando productos:', error.message)
      toast.error('No se pudo cargar el catálogo')
      return
    }
    if (costError) console.error('[admin/productos] Error cargando costos vigentes:', costError.message)
    const costMap = new Map((costs ?? []).map((row: any) => [row.product_id, Number(row.costo_promedio ?? 0)]))
    setProducts((data ?? []).map((product: any) => ({
      ...product,
      costo: costMap.has(product.id) ? costMap.get(product.id) : product.costo,
    })))
  }

  useEffect(() => { load() }, [])

  const openEdit = (p: any) => {
    setEditing(p)
    setForm({ nombre: p.nombre, marca: p.marca??''  , precio: String(p.precio), costo: String(p.costo??0), stock: String(p.stock), stock_minimo: String(p.stock_minimo??5), tipo: (p.tipo??'esferico') as any, subcategoria: p.subcategoria??'', sku: p.sku??'', descripcion: p.descripcion??''  })
    setShowForm(true)
  }

  const save = async () => {
    const nombre = form.nombre.trim()
    const precio = Number(form.precio)
    const costo = Number(form.costo || 0)
    const stock = Number(form.stock || 0)
    const stockMinimo = Number(form.stock_minimo || 5)
    if (!nombre) { toast.error('El nombre del producto es obligatorio'); return }
    if (!Number.isFinite(precio) || precio < 0 || !Number.isFinite(costo) || costo < 0) {
      toast.error('Precio y costo deben ser números válidos y no negativos')
      return
    }
    if (!Number.isSafeInteger(stock) || stock < 0 || !Number.isSafeInteger(stockMinimo) || stockMinimo < 0) {
      toast.error('Stock y stock mínimo deben ser enteros no negativos')
      return
    }

    if (editing) {
      const { count, error: variantError } = await sb.from('product_inventory')
        .select('id', { count: 'exact', head: true })
        .eq('product_id', editing.id)
      if (variantError) { toast.error('No se pudo validar el inventario del producto'); return }
      if ((count ?? 0) > 0 && form.tipo !== editing.tipo) {
        toast.error('No se puede cambiar el tipo de un producto que ya tiene variantes de inventario')
        return
      }
    }

    const variantManaged = VARIANT_TYPES.includes(form.tipo as any)
    const payload: any = {
      nombre, marca: form.marca.trim() || null, precio, costo,
      stock: variantManaged ? (editing?.stock ?? 0) : stock,
      stock_minimo: stockMinimo,
      tipo: form.tipo,
      subcategoria: form.subcategoria || null,
      sku: form.sku.trim() || null,
      descripcion: form.descripcion.trim() || null,
    }
    if (editing) {
      const { error } = await sb.from('products').update(payload).eq('id', editing.id)
      if (error) { console.error('[admin/productos] Error actualizando:', error.message); toast.error('Error al actualizar el producto'); return }
      const { error: costError } = await sb.from('product_costs').upsert({
        product_id: editing.id, costo_promedio: costo, costo_ultimo: costo, updated_at: new Date().toISOString()
      }, { onConflict: 'product_id' })
      if (costError) { console.error('[admin/productos] Error guardando costo:', costError.message); toast.error('Producto actualizado, pero no se pudo actualizar el costo vigente'); return }
      toast.success('Producto actualizado')
      setShowForm(false); setEditing(null); load()
    } else {
      const { data: createdProduct, error } = await sb.from('products').insert([{ ...payload, activo: true }]).select('id').single()
      if (error || !createdProduct) { console.error('[admin/productos] Error creando:', error?.message); toast.error('Error al crear el producto'); return }
      const { error: costError } = await sb.from('product_costs').upsert({
        product_id: createdProduct.id, costo_promedio: costo, costo_ultimo: costo, updated_at: new Date().toISOString()
      }, { onConflict: 'product_id' })
      if (costError) { console.error('[admin/productos] Error guardando costo inicial:', costError.message); toast.error('Producto creado, pero no se pudo guardar el costo vigente'); return }
      toast.success('Producto creado')
      setShowForm(false); load()
    }
  }

  const del = async (id: string) => {
    if (!confirm('Desactivar producto?')) return
    const { error } = await sb.from('products').update({ activo: false }).eq('id', id)
    if (error) {
      console.error('[admin/productos] Error desactivando producto:', error.message)
      toast.error('No se pudo desactivar el producto')
      return
    }
    toast.success('Producto desactivado'); load()
  }

  const exportCSV = () => {
    const headers = ['nombre','marca','tipo','subcategoria','sku','precio','costo','stock','stock_minimo','descripcion','activo']
    const escapeCsv = (value: unknown) => '"' + String(value ?? '').replace(/"/g, '""') + '"'
    const rows = products.map(product => headers.map(key => escapeCsv((product as any)[key])).join(','))
    const csv = [headers.join(','), ...rows].join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'productos_contactgo.csv'; a.click()
    URL.revokeObjectURL(url)
    toast.success('Archivo descargado')
  }

  const importCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImporting(true)
    let created = 0; let updated = 0; let errors = 0
    try {
      const rows = parseCsvRows(await file.text())
      if (rows.length < 2) {
        toast.error('El archivo CSV no contiene productos para importar')
        return
      }
      const headers = rows[0].map(header => header.trim())
      if (!headers.includes('nombre')) {
        toast.error('El CSV debe incluir una columna nombre')
        return
      }

      for (let i = 1; i < rows.length; i++) {
        const row: Record<string, string> = {}
        headers.forEach((header, idx) => { row[header] = (rows[i][idx] ?? '').trim() })
        if (!row.nombre) continue

        const precio = row.precio === undefined || row.precio === '' ? 0 : Number(row.precio)
        const costo = row.costo === undefined || row.costo === '' ? 0 : Number(row.costo)
        const stock = row.stock === undefined || row.stock === '' ? 0 : Number(row.stock)
        const stockMinimo = row.stock_minimo === undefined || row.stock_minimo === '' ? 5 : Number(row.stock_minimo)
        if (![precio, costo, stock, stockMinimo].every(Number.isFinite) || precio < 0 || costo < 0 || stock < 0 || stockMinimo < 0) {
          errors++
          continue
        }

        const tipo = row.tipo || 'esferico'
        if (!TIPOS.includes(tipo as any) || !Number.isSafeInteger(stock) || !Number.isSafeInteger(stockMinimo)) {
          errors++
          continue
        }
        const payload: any = {
          nombre: row.nombre, marca: row.marca || null, tipo,
          subcategoria: row.subcategoria || null, sku: row.sku || null,
          precio, costo, stock, stock_minimo: stockMinimo,
          descripcion: row.descripcion || null, activo: row.activo?.toLowerCase() !== 'false'
        }
        const { data: existing, error: lookupError } = await sb.from('products').select('id,stock,tipo').eq('nombre', row.nombre).maybeSingle()
        if (lookupError) { errors++; continue }
        if (existing) {
          if (existing.tipo !== tipo) {
            const { count: variantCount, error: variantError } = await sb.from('product_inventory')
              .select('id', { count: 'exact', head: true }).eq('product_id', existing.id)
            if (variantError || (variantCount ?? 0) > 0) { errors++; continue }
          }
          if (VARIANT_TYPES.includes(tipo as any)) payload.stock = existing.stock ?? 0
          const { error } = await sb.from('products').update(payload).eq('id', existing.id)
          if (error) { errors++; continue }
          const { error: costError } = await sb.from('product_costs').upsert({
            product_id: existing.id, costo_promedio: costo, costo_ultimo: costo, updated_at: new Date().toISOString()
          }, { onConflict: 'product_id' })
          if (costError) errors++; else updated++
        } else {
          if (VARIANT_TYPES.includes(tipo as any)) payload.stock = 0
          const { data: createdProduct, error } = await sb.from('products').insert([payload]).select('id').single()
          if (error || !createdProduct) { errors++; continue }
          const { error: costError } = await sb.from('product_costs').upsert({
            product_id: createdProduct.id, costo_promedio: costo, costo_ultimo: costo, updated_at: new Date().toISOString()
          }, { onConflict: 'product_id' })
          if (costError) errors++; else created++
        }
      }

      if (errors) toast.error(`Importación parcial: ${created} creados, ${updated} actualizados, ${errors} con error`)
      else toast.success(`Importación completada: ${created} creados, ${updated} actualizados`)
      await load()
    } catch (error) {
      console.error('[admin/productos] Error importando CSV:', error)
      toast.error('No se pudo procesar el archivo CSV')
    } finally {
      setImporting(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const filtered = products.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    (p.marca ?? '').toLowerCase().includes(search.toLowerCase())
  )

  const TIPO_COLOR: Record<string, string> = { esferico:'bg-blue-50 text-blue-700',torico:'bg-purple-50 text-purple-700',multifocal:'bg-indigo-50 text-indigo-700',color:'bg-pink-50 text-pink-700',solucion:'bg-cyan-50 text-cyan-700',gota:'bg-teal-50 text-teal-700' }

  return (
    <div className="w-full pb-10">

        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-7 flex-wrap gap-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Productos</h1>
              <p className="text-gray-500 text-sm">{products.length} productos</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4" /> Exportar CSV
              </button>
              <label className={"flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer " + (importing ? 'bg-gray-100 text-gray-400' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50')}>
                <Upload className="w-4 h-4" /> {importing ? 'Importando...' : 'Importar CSV'}
                <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={importCSV} disabled={importing} />
              </label>
              <button onClick={() => { setEditing(null); setForm({ nombre:'',marca:'',precio:'',costo:'',stock:'',stock_minimo:'5',tipo:'esferico',subcategoria:'',sku:'',descripcion:'' }); setShowForm(true) }}
                className="flex items-center gap-2 px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-semibold transition-colors">
                <Plus className="w-4 h-4" /> Nuevo producto
              </button>
            </div>
          </div>

          <div className="relative mb-5 max-w-sm">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="input !pl-9" />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm" style={{minWidth:'600px'}}>
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['SKU','Producto','Tipo','Subcategoria','Precio','Costo','Margen','Stock','Estado','Acciones'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((p: any) => {
                    const margen = p.costo > 0 && p.precio > 0 ? Math.round(((p.precio - p.costo) / p.precio) * 100) : 0
                    const stockMin = p.stock_minimo ?? 5
                    const variantManaged = VARIANT_TYPES.includes(p.tipo as any)
                    const ss = p.stock === 0 ? 'sin' : (variantManaged && p.stock >= 900) ? 'ok' : p.stock <= stockMin ? 'bajo' : 'ok'
                    const stockLabel = variantManaged && p.stock >= 900 ? 'Disponible' : p.stock
                    return (
                      <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3"><span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-400">{p.sku??'—'}</span></td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {p.imagen_url ? <Image src={p.imagen_url} unoptimized width={32} height={32} className="w-8 h-8 rounded-lg object-cover" alt="" /> : <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center"><Eye className="w-3 h-3 text-gray-400" /></div>}
                            <span className="font-medium text-gray-900 text-xs">{p.nombre}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className={"px-2 py-1 rounded-lg text-xs font-semibold "+(TIPO_COLOR[p.tipo]??'bg-gray-100 text-gray-600')}>{p.tipo}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-500">{p.subcategoria??'—'}</td>
                        <td className="px-4 py-3 font-semibold text-sm">RD${p.precio?.toLocaleString()}</td>
                        <td className="px-4 py-3 text-gray-500 text-sm">{p.costo>0?'RD$'+p.costo?.toLocaleString():'—'}</td>
                        <td className="px-4 py-3"><span className={"text-sm font-bold "+(margen>=40?'text-green-600':margen>=20?'text-yellow-600':'text-red-500')}>{p.costo>0&&p.precio>0?margen+'%':'—'}</span></td>
                        <td className="px-4 py-3">
                          <span className={"font-bold "+(ss==='sin'?'text-red-500':ss==='bajo'?'text-yellow-500':'text-green-600')}>{stockLabel}</span>
                          {ss!=='ok' && <AlertTriangle className="w-3 h-3 inline ml-1 text-amber-400" />}
                          <p className="text-xs text-gray-400">{variantManaged ? 'máximo por variante' : `mínimo: ${stockMin}`}</p>
                        </td>
                        <td className="px-4 py-3"><span className={"px-2 py-1 rounded-full text-xs font-semibold "+(p.activo?'bg-green-50 text-green-700':'bg-gray-100 text-gray-400')}>{p.activo?'Activo':'Inactivo'}</span></td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-blue-100 rounded-lg text-blue-600"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => del(p.id)} className="p-1.5 hover:bg-red-100 rounded-lg text-red-400"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar producto' : 'Nuevo producto'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Nombre</label>
                <input value={form.nombre} onChange={e => setForm(f => ({...f, nombre: e.target.value}))} className="input" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Marca</label>
                  <input value={form.marca} onChange={e => setForm(f => ({...f, marca: e.target.value}))} className="input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">SKU</label>
                  <input value={form.sku} onChange={e => setForm(f => ({...f, sku: e.target.value}))} className="input" placeholder="Ej: AOY-001" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Tipo</label>
                  <select value={form.tipo} onChange={e => setForm(f => ({...f, tipo: e.target.value as any}))} className="input">
                    {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Subcategoria</label>
                  <select value={form.subcategoria} onChange={e => setForm(f => ({...f, subcategoria: e.target.value}))} className="input">
                    <option value="">-- Selecciona --</option>
                    {SUBCATS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Precio RD$</label>
                  <input type="number" value={form.precio} onChange={e => setForm(f => ({...f, precio: e.target.value}))} className="input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Costo RD$</label>
                  <input type="number" value={form.costo} onChange={e => setForm(f => ({...f, costo: e.target.value}))} className="input" />
                </div>
                {VARIANT_TYPES.includes(form.tipo as any) ? (
                  <div className="col-span-3 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-800">
                    La disponibilidad de lentes se administra por variante. El stock general se calcula automáticamente y no se modifica desde este formulario.
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Stock</label>
                    <input type="number" min="0" step="1" value={form.stock} onChange={e => setForm(f => ({...f, stock: e.target.value}))} className="input" />
                  </div>
                )}
              </div>
              {!VARIANT_TYPES.includes(form.tipo as any) && (
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Stock mínimo</label>
                  <input type="number" min="0" step="1" value={form.stock_minimo} onChange={e => setForm(f => ({...f, stock_minimo: e.target.value}))} className="input" />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Descripcion</label>
                <textarea rows={2} value={form.descripcion} onChange={e => setForm(f => ({...f, descripcion: e.target.value}))} className="input resize-none" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancelar</button>
              <button onClick={save} className="flex-1 px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-semibold">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
