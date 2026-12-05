'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { Plus, Package, TrendingDown, ChevronRight, Check, X, ShoppingCart, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ComprasPage() {
  const sb = createClient()
  const [tab, setTab] = useState<'ordenes'|'costos'|'nueva'>('ordenes')
  const [ordenes, setOrdenes] = useState<any[]>([])
  const [costos,  setCostos]  = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [suppliers, setSuppliers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [selected, setSelected] = useState<any>(null)

  // Nueva orden
  const [newOrder, setNewOrder] = useState({
    supplier_id: '', fecha_llegada: '', notas: '',
    items: [] as {product_id:string, inventory_id:string, sph:string, cyl:string, axis:string, add_power:string, color:string, cantidad:number, costo_unitario:number}[]
  })

  const cargar = async () => {
    setLoading(true)
    setLoadError('')
    const [ordersRes, costsRes, productsRes, suppliersRes] = await Promise.all([
      sb.from('purchase_orders').select('*,suppliers(nombre)').order('created_at',{ascending:false}).limit(50),
      sb.from('product_costs').select('*,products(nombre,precio,sku,imagen_url)').order('updated_at',{ascending:false}),
      sb.from('products').select('id,nombre,sku,precio,imagen_url,tipo,sph_min,sph_max,sph_step').eq('activo',true).order('nombre'),
      sb.from('suppliers').select('*').eq('activo',true),
    ])
    const error = ordersRes.error || costsRes.error || productsRes.error || suppliersRes.error
    if (error) {
      console.error('[admin/compras] Error cargando módulo:', error.message)
      setLoadError('No se pudieron cargar todos los datos de compras y costos.')
    }
    setOrdenes(ordersRes.data ?? [])
    setCostos(costsRes.data ?? [])
    setProducts(productsRes.data ?? [])
    setSuppliers(suppliersRes.data ?? [])
    setLoading(false)
  }

  useEffect(() => { cargar() }, [])

  const addItem = () => setNewOrder(n => ({...n, items:[...n.items,{product_id:'',inventory_id:'',sph:'',cyl:'',axis:'',add_power:'',color:'',cantidad:1,costo_unitario:0}]}))
  const removeItem = (i:number) => setNewOrder(n=>({...n,items:n.items.filter((_,j)=>j!==i)}))
  const updateItem = (i:number, field:string, val:any) =>
    setNewOrder(n=>({...n,items:n.items.map((it,j)=>j===i?{...it,[field]:val}:it)}))

  const total = newOrder.items.reduce((s,i)=>s+(i.cantidad*(i.costo_unitario||0)),0)

  const crearOrden = async () => {
    if (!newOrder.supplier_id || newOrder.items.length === 0) {
      toast.error('Selecciona proveedor y agrega productos')
      return
    }

    for (const item of newOrder.items) {
      const product = products.find(p => p.id === item.product_id)
      if (!product) { toast.error('Selecciona un producto válido en cada línea'); return }
      if (!Number.isSafeInteger(Number(item.cantidad)) || Number(item.cantidad) <= 0) {
        toast.error(`Cantidad inválida para ${product.nombre}`); return
      }
      if (!Number.isFinite(Number(item.costo_unitario)) || Number(item.costo_unitario) < 0) {
        toast.error(`Costo inválido para ${product.nombre}`); return
      }
      const isLens = ['esferico','torico','multifocal','color'].includes(product.tipo)
      const isToric = product.tipo === 'torico' || /toric/i.test(product.nombre)
      const isMultifocal = product.tipo === 'multifocal' || /multifocal/i.test(product.nombre)
      if (isLens && (item.sph === '' || !Number.isFinite(Number(item.sph)))) {
        toast.error(`Indica SPH para ${product.nombre}`); return
      }
      if (isToric && (item.cyl === '' || item.axis === '' || Number(item.axis) < 10 || Number(item.axis) > 180 || Number(item.axis) % 10 !== 0)) {
        toast.error(`Indica CYL y AXIS válido (10°–180°) para ${product.nombre}`); return
      }
      if (isMultifocal && !item.add_power.trim()) {
        toast.error(`Indica ADD para ${product.nombre}`); return
      }
      if (product.tipo === 'color' && !item.color.trim()) {
        toast.error(`Indica el color para ${product.nombre}`); return
      }
    }

    const numero = `OC-${Date.now().toString().slice(-8)}`
    const { error } = await sb.rpc('create_purchase_order', {
      p_numero: numero,
      p_supplier_id: newOrder.supplier_id,
      p_fecha_llegada: newOrder.fecha_llegada || null,
      p_notas: newOrder.notas || null,
      p_items: newOrder.items.map(item => ({
        product_id: item.product_id,
        inventory_id: item.inventory_id || null,
        sph: item.sph === '' ? null : Number(item.sph),
        cyl: item.cyl === '' ? null : Number(item.cyl),
        axis: item.axis === '' ? null : Number(item.axis),
        add_power: item.add_power.trim() || null,
        color: item.color.trim() || null,
        cantidad: Number(item.cantidad),
        costo_unitario: Number(item.costo_unitario),
      })),
    })
    if (error) {
      console.error('[admin/compras] Error creando orden:', error.message)
      toast.error(error.message || 'No se pudo crear la orden de compra')
      return
    }

    toast.success(`Orden ${numero} creada`)
    setTab('ordenes')
    setNewOrder({supplier_id:'',fecha_llegada:'',notas:'',items:[]})
    await cargar()
  }

  const recibirOrden = async (orden:any) => {
    if (!confirm(`¿Marcar orden ${orden.numero} como RECIBIDA? Esto actualizará inventario, costos y caja en una sola operación.`)) return

    const { data, error } = await sb.rpc('receive_purchase_order', { p_order_id: orden.id })
    if (error) {
      console.error('[admin/compras] Error recibiendo orden:', error.message)
      toast.error(error.message || 'No se pudo recibir la orden')
      return
    }

    toast.success(`Orden recibida: ${data?.items_received ?? 0} líneas procesadas`)
    setSelected(null)
    await cargar()
  }

  const estadoColor: Record<string,string> = {
    borrador:'bg-gray-100 text-gray-600', enviada:'bg-blue-100 text-blue-700',
    recibida:'bg-green-100 text-green-700', cancelada:'bg-red-100 text-red-700'
  }

  if (loading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"/></div>

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-5xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900">🛒 Compras y Costos</h1>
            <p className="text-gray-500 text-sm">Órdenes de compra · costo ponderado en productos simples, último costo en variantes · margen estimado</p>
          </div>
          <button onClick={()=>setTab('nueva')}
            className="flex items-center gap-2 bg-teal-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-teal-600">
            <Plus className="w-4 h-4"/> Nueva orden
          </button>
        </div>

        {loadError && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{loadError}</div>}

        {/* Tabs */}
        <div className="flex gap-2">
          {(['ordenes','costos','nueva'] as const).map(t=>(
            <button key={t} onClick={()=>setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${tab===t?'bg-teal-500 text-white':'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'}`}>
              {t==='ordenes'?'📋 Órdenes':t==='costos'?'💰 Costos':'➕ Nueva orden'}
            </button>
          ))}
        </div>

        {/* ── ÓRDENES ── */}
        {tab==='ordenes' && (
          <div className="space-y-3">
            {ordenes.length===0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
                <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30"/>
                <p className="font-medium">No hay órdenes de compra aún</p>
                <button onClick={()=>setTab('nueva')} className="mt-3 text-primary-600 font-bold text-sm">+ Crear primera orden</button>
              </div>
            )}
            {ordenes.map(o=>(
              <div key={o.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 cursor-pointer hover:border-primary-200"
                onClick={()=>setSelected(selected?.id===o.id?null:o)}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-black text-gray-900">{o.numero}</p>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${estadoColor[o.estado]??'bg-gray-100 text-gray-600'}`}>{o.estado}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{o.suppliers?.nombre} · {new Date(o.created_at).toLocaleDateString('es-DO')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900">RD${Number(o.total).toLocaleString()}</p>
                    {o.fecha_llegada && <p className="text-xs text-gray-400">Llegada: {o.fecha_llegada}</p>}
                  </div>
                </div>
                {selected?.id===o.id && (
                  <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                    {o.estado==='borrador' && (
                      <button onClick={e=>{e.stopPropagation();recibirOrden(o)}}
                        className="flex items-center gap-1.5 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-700">
                        <Check className="w-4 h-4"/> Marcar como recibida
                      </button>
                    )}
                    {o.estado==='recibida' && <p className="text-sm text-green-600 font-bold">✅ Inventario y costos actualizados</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── COSTOS ── */}
        {tab==='costos' && (
          <div className="space-y-2">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase">Producto</th>
                  <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase">Precio venta</th>
                  <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase">Costo promedio</th>
                  <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase">Margen</th>
                  <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase">Margen %</th>
                </tr></thead>
                <tbody>
                  {costos.map(c=>{
                    const precio = Number(c.products?.precio??0)
                    const costo  = Number(c.costo_promedio??0)
                    const margen = precio - costo
                    const pct    = precio>0 ? (margen/precio*100) : 0
                    return (
                      <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900 text-xs">{c.products?.nombre}</p>
                          <p className="text-[10px] text-gray-400">{c.products?.sku}</p>
                        </td>
                        <td className="px-4 py-3 text-right font-medium">RD${precio.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <input type="number" defaultValue={costo}
                              onBlur={async e=>{
                                const v = Number(e.target.value)
                                if (!Number.isFinite(v) || v < 0) { toast.error('Indica un costo válido'); e.target.value = String(costo); return }
                                const { error } = await sb.from('product_costs').upsert({product_id:c.product_id,costo_promedio:v,costo_ultimo:v,updated_at:new Date().toISOString()},{onConflict:'product_id'})
                                if (error) { console.error('[admin/compras] Error actualizando costo:', error.message); toast.error('No se pudo actualizar el costo'); return }
                                toast.success('Costo actualizado')
                                await cargar()
                              }}
                              className="w-24 text-right border border-gray-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-primary-400"/>
                          </div>
                        </td>
                        <td className={`px-4 py-3 text-right font-bold text-xs ${margen>0?'text-green-700':'text-red-600'}`}>
                          RD${margen.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={`text-xs font-black px-2 py-1 rounded-full ${pct>=30?'bg-green-100 text-green-700':pct>=15?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>
                            {pct.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── NUEVA ORDEN ── */}
        {tab==='nueva' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-black text-gray-900">Nueva orden de compra</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Proveedor *</label>
                <select value={newOrder.supplier_id} onChange={e=>setNewOrder(n=>({...n,supplier_id:e.target.value}))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary-400" style={{fontSize:'16px'}}>
                  <option value="">Seleccionar...</option>
                  {suppliers.map(s=><option key={s.id} value={s.id}>{s.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Fecha de llegada esperada</label>
                <input type="date" value={newOrder.fecha_llegada} onChange={e=>setNewOrder(n=>({...n,fecha_llegada:e.target.value}))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary-400"/>
              </div>
            </div>

            {/* Items */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-gray-500">Productos</label>
                <button onClick={addItem} className="text-xs text-primary-600 font-bold flex items-center gap-1 hover:text-primary-700">
                  <Plus className="w-3.5 h-3.5"/> Agregar producto
                </button>
              </div>
              <div className="space-y-2">
                {newOrder.items.map((item,i)=>(
                  <div key={i} className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-5">
                      <select value={item.product_id} onChange={e=>{
                        const productId = e.target.value
                        setNewOrder(n=>({...n,items:n.items.map((it,j)=>j===i?{...it,product_id:productId,inventory_id:'',sph:'',cyl:'',axis:'',add_power:'',color:''}:it)}))
                      }}
                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:border-primary-400" style={{fontSize:'16px'}}>
                        <option value="">Producto...</option>
                        {products.map(p=><option key={p.id} value={p.id}>{p.nombre}</option>)}
                      </select>
                    </div>
                    <div className="col-span-2">
                      <input type="number" min="1" placeholder="Cant." value={item.cantidad}
                        onChange={e=>updateItem(i,'cantidad',Number(e.target.value))}
                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:border-primary-400 text-center"/>
                    </div>
                    <div className="col-span-3">
                      <input type="number" min="0" placeholder="Costo unit." value={item.costo_unitario||''}
                        onChange={e=>updateItem(i,'costo_unitario',Number(e.target.value))}
                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:border-primary-400"/>
                    </div>
                    <div className="col-span-1 text-right text-xs font-bold text-gray-700">
                      RD${(item.cantidad*(item.costo_unitario||0)).toLocaleString()}
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button onClick={()=>removeItem(i)} className="text-red-400 hover:text-red-600"><X className="w-4 h-4"/></button>
                    </div>
                    {(() => {
                      const product = products.find(p => p.id === item.product_id)
                      if (!product || !['esferico','torico','multifocal','color'].includes(product.tipo)) return null
                      const isToric = product.tipo === 'torico' || /toric/i.test(product.nombre)
                      const isMultifocal = product.tipo === 'multifocal' || /multifocal/i.test(product.nombre)
                      return (
                        <div className="col-span-12 grid grid-cols-2 sm:grid-cols-5 gap-2 rounded-lg bg-blue-50 p-3">
                          <label className="text-[10px] font-bold text-gray-600">SPH *
                            <input type="number" step={product.sph_step ?? 0.25} min={product.sph_min ?? -20} max={product.sph_max ?? 20}
                              value={item.sph} onChange={e=>updateItem(i,'sph',e.target.value)}
                              className="mt-1 w-full rounded-lg border border-gray-200 px-2 py-2 text-xs"/>
                          </label>
                          {isToric && <>
                            <label className="text-[10px] font-bold text-gray-600">CYL *
                              <input type="number" step="0.25" value={item.cyl} onChange={e=>updateItem(i,'cyl',e.target.value)}
                                className="mt-1 w-full rounded-lg border border-gray-200 px-2 py-2 text-xs"/>
                            </label>
                            <label className="text-[10px] font-bold text-gray-600">AXIS * (10°)
                              <input type="number" min="10" max="180" step="10" value={item.axis} onChange={e=>updateItem(i,'axis',e.target.value)}
                                className="mt-1 w-full rounded-lg border border-gray-200 px-2 py-2 text-xs"/>
                            </label>
                          </>}
                          {isMultifocal && <label className="text-[10px] font-bold text-gray-600">ADD *
                            <input type="text" value={item.add_power} placeholder="LOW / MED / HIGH / +1.50"
                              onChange={e=>updateItem(i,'add_power',e.target.value)}
                              className="mt-1 w-full rounded-lg border border-gray-200 px-2 py-2 text-xs"/>
                          </label>}
                          {product.tipo === 'color' && <label className="text-[10px] font-bold text-gray-600">Color *
                            <input type="text" value={item.color} placeholder="Pure Hazel"
                              onChange={e=>updateItem(i,'color',e.target.value)}
                              className="mt-1 w-full rounded-lg border border-gray-200 px-2 py-2 text-xs"/>
                          </label>}
                        </div>
                      )
                    })()}
                  </div>
                ))}
                {newOrder.items.length===0 && (
                  <button onClick={addItem} className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm hover:border-primary-300 hover:text-primary-600">
                    + Agregar primer producto
                  </button>
                )}
              </div>
            </div>

            {newOrder.items.length>0 && (
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">{newOrder.items.length} productos</p>
                  <p className="text-xl font-black text-gray-900">Total: RD${total.toLocaleString()}</p>
                </div>
                <button onClick={crearOrden}
                  className="bg-teal-500 text-white px-6 py-3 rounded-xl font-black hover:bg-teal-600">
                  Crear orden de compra
                </button>
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-gray-500 mb-1 block">Notas</label>
              <textarea value={newOrder.notas} onChange={e=>setNewOrder(n=>({...n,notas:e.target.value}))}
                rows={2} placeholder="Instrucciones especiales, referencia de pago..."
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary-400 resize-none"/>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
