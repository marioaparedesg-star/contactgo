'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { Search, Users, ShoppingBag, Mail, Phone, X, ChevronRight, Calendar, TrendingUp } from 'lucide-react'

export default function ClientesPage() {
  const sb = createClient()
  
  const [clientes, setClientes]   = useState<any[]>([])
  const [pedidos,  setPedidos]    = useState<Record<string,any[]>>({})
  const [selected, setSelected]   = useState<any>(null)
  const [search,   setSearch]     = useState('')
  const [loading,  setLoading]    = useState(true)
  const [loadError, setLoadError] = useState('')
  const [statsMap, setStatsMap]   = useState<Record<string,{total:number,ltv:number}>>({})
  const [regularizando, setRegularizando] = useState(false)
  const [regularizacion, setRegularizacion] = useState<any>(null)
  const [regularizacionError, setRegularizacionError] = useState('')

  const regularizarCuentasWhatsApp = async () => {
    if (!window.confirm('Se crearán cuentas solo para clientes con ventas por WhatsApp que todavía no tengan cuenta. Se enviará a cada uno un enlace para establecer su contraseña. No se modificarán pedidos históricos ni cuentas existentes. ¿Continuar?')) return
    setRegularizando(true)
    setRegularizacion(null)
    setRegularizacionError('')
    try {
      const response = await fetch('/api/admin/regularizar-cuentas-whatsapp', { method: 'POST' })
      const data = await response.json()
      if (!response.ok || !data.ok) throw new Error(data.error ?? 'No se pudo completar la regularización.')
      setRegularizacion(data.summary)
    } catch (error: any) {
      setRegularizacionError(error?.message ?? 'Error al regularizar las cuentas.')
    } finally {
      setRegularizando(false)
    }
  }

  useEffect(()=>{
    sb.from('profiles').select('id,nombre,email,telefono,created_at,activo').eq('role','customer').order('created_at',{ascending:false})
      .then(async ({data,error})=>{
        if (error) {
          console.error('[admin/clientes] Error cargando clientes:', error.message)
          setLoadError('No se pudo cargar la lista de clientes.')
          setLoading(false)
          return
        }
        const cs = data??[]
        setClientes(cs)
        // Cargar pedidos y pagos reales para calcular LTV cobrado, incluidos abonos.
        if (cs.length > 0) {
          const ids = cs.map((c:any) => c.id)
          const { data: ords, error: ordersError } = await sb.from('orders')
            .select('id,user_id,total,pago_estado,estado')
            .in('user_id', ids)
            .not('estado', 'eq', 'cancelado')
            .eq('es_prueba', false)
            .range(0, 9999)

          if (ordersError) {
            console.error('[admin/clientes] Error cargando pedidos:', ordersError.message)
            setLoadError('La lista cargó, pero no se pudieron calcular los indicadores de pedidos y cobros.')
          }

          const orderRows = ords ?? []
          const orderIds = orderRows.map((o:any) => o.id)
          let payments: any[] = []
          if (orderIds.length > 0) {
            const { data: paymentRows, error: paymentsError } = await sb.from('order_payments')
              .select('order_id,monto')
              .in('order_id', orderIds)
              .range(0, 9999)
            if (paymentsError) {
              console.error('[admin/clientes] Error cargando abonos:', paymentsError.message)
              setLoadError('Los pedidos cargaron, pero el LTV puede estar incompleto porque no se pudieron consultar los abonos.')
            } else {
              payments = paymentRows ?? []
            }
          }

          const collectedByOrder: Record<string, number> = {}
          payments.forEach((payment:any) => {
            collectedByOrder[payment.order_id] = (collectedByOrder[payment.order_id] ?? 0) + Number(payment.monto ?? 0)
          })
          const map: Record<string,{total:number,ltv:number}> = {}
          orderRows.forEach((o:any) => {
            if (!map[o.user_id]) map[o.user_id] = { total: 0, ltv: 0 }
            map[o.user_id].total++
            const collected = o.pago_estado === 'pagado'
              ? Number(o.total ?? 0)
              : (collectedByOrder[o.id] ?? 0)
            map[o.user_id].ltv += collected
          })
          setStatsMap(map)
        }
        setLoading(false)
      })
      .catch((error:any) => {
        console.error('[admin/clientes] Error inesperado:', error)
        setLoadError('Ocurrió un error al cargar los clientes.')
        setLoading(false)
      })
  },[])

  const abrirCliente = async (c:any) => {
    setSelected(c)
    if (!pedidos[c.id]) {
      const {data,error} = await sb.from('orders').select('id,total,estado,metodo_pago,numero_orden,created_at')
        .eq('user_id',c.id).not('pago_estado','eq','declinado').eq('es_prueba', false).order('created_at',{ascending:false})
      if (error) {
        console.error('[admin/clientes] Error cargando pedidos del cliente:', error.message)
        setLoadError('No se pudo cargar el historial de pedidos de este cliente.')
        return
      }
      setPedidos(p=>({...p,[c.id]:data??[]}))
    }
  }

  const filtrados = clientes.filter(c=>
    !search||c.nombre?.toLowerCase().includes(search.toLowerCase())||
    c.email?.toLowerCase().includes(search.toLowerCase())||
    c.telefono?.includes(search)
  )

  const ESTADO_COLOR: Record<string,string> = {
    pendiente:'bg-amber-100 text-amber-700', confirmado:'bg-blue-100 text-blue-700',
    entregado:'bg-green-100 text-green-700', cancelado:'bg-red-100 text-red-700',
    enviado:'bg-indigo-100 text-indigo-700', preparando:'bg-purple-100 text-purple-700',
  }

  const totalLTV = clientes.reduce((s,c)=>s+(statsMap[c.id]?.ltv??0),0)

  return (
    <div className="max-w-7xl mx-auto w-full">
<div className="max-w-7xl mx-auto p-4 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900">Clientes</h1>
              <p className="text-gray-400 text-sm mt-0.5">{clientes.length} registrados</p>
            </div>
            <button onClick={regularizarCuentasWhatsApp} disabled={regularizando}
              className="rounded-xl bg-[#002455] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">
              {regularizando ? 'Regularizando cuentas…' : 'Crear cuentas de ventas WhatsApp'}
            </button>
          </div>
          {regularizacionError && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{regularizacionError}</div>}
          {regularizacion && <div className="mb-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
            <p className="font-bold mb-2">Resultado de la regularización</p>
            <p>Encontrados: {regularizacion.encontrados} · Cuentas creadas: {regularizacion.creadas} · Correos aceptados: {regularizacion.correos_enviados} · Ya existían: {regularizacion.ya_existian} · Errores: {regularizacion.errores}</p>
            {regularizacion.detalle?.length > 0 && <details className="mt-2"><summary className="cursor-pointer font-semibold">Ver detalle por correo</summary><ul className="mt-2 space-y-1">{regularizacion.detalle.map((item:any) => <li key={item.email}>{item.email}: {item.resultado}{item.error ? ` — ${item.error}` : ''}</li>)}</ul></details>}
          </div>}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              {icon:Users, label:'Total clientes',     val:clientes.length,                              color:'text-blue-600',   bg:'bg-blue-50'},
              {icon:ShoppingBag, label:'Con pedidos',  val:Object.keys(statsMap).length,                 color:'text-green-600',  bg:'bg-green-50'},
              {icon:TrendingUp, label:'LTV total',     val:`RD$${Math.round(totalLTV).toLocaleString()}`,color:'text-purple-600', bg:'bg-purple-50'},
              {icon:Calendar, label:'Esta semana',     val:clientes.filter(c=>new Date(c.created_at)>new Date(Date.now()-7*24*3600*1000)).length, color:'text-indigo-600',bg:'bg-indigo-50'},
            ].map(({icon:Icon,label,val,color,bg})=>(
              <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className={`w-8 h-8 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-4 h-4 ${color}`}/>
                </div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-xl font-black text-gray-900 mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          {/* Búsqueda */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input placeholder="Buscar por nombre, email o teléfono..." value={search} onChange={e=>setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"/>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Lista */}
            <div className="space-y-2">
              {loading&&<p className="text-center text-gray-400 text-sm py-8">Cargando...</p>}
              {filtrados.map(c=>{
                const stats=statsMap[c.id]
                const isSelected=selected?.id===c.id
                return (
                  <button key={c.id} onClick={()=>abrirCliente(c)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${isSelected?'border-primary-400 bg-teal-50/50 shadow-md':'border-gray-100 bg-white hover:border-gray-200 shadow-sm'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-teal-50 flex items-center justify-center text-sm font-bold text-primary-600 shrink-0">
                        {c.nombre?.charAt(0)?.toUpperCase()??'?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 truncate">{c.nombre??'Sin nombre'}</p>
                        <p className="text-xs text-gray-400 truncate">{c.email}</p>
                        {c.telefono && <p className="text-xs text-gray-400 truncate flex items-center gap-1"><Phone className="w-3 h-3 shrink-0"/>{c.telefono}</p>}
                      </div>
                      <div className="text-right shrink-0">
                        {stats?(
                          <>
                            <p className="text-xs font-bold text-green-600">RD${Math.round(stats.ltv).toLocaleString()}</p>
                            <p className="text-[10px] text-gray-400">{stats.total} pedido{stats.total!==1?'s':''}</p>
                          </>
                        ):<p className="text-[10px] text-gray-300">Sin pedidos</p>}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Detalle cliente */}
            {selected&&(
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-lg font-black text-primary-600">
                      {selected.nombre?.charAt(0)?.toUpperCase()??'?'}
                    </div>
                    <div>
                      <h2 className="font-black text-gray-900">{selected.nombre??'Sin nombre'}</h2>
                      <p className="text-xs text-gray-400">Cliente desde {new Date(selected.created_at).toLocaleDateString('es-DO',{month:'short',year:'numeric'})}</p>
                    </div>
                  </div>
                  <button onClick={()=>setSelected(null)} className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4"/></button>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-green-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-black text-green-700">RD${Math.round(statsMap[selected.id]?.ltv??0).toLocaleString()}</p>
                    <p className="text-xs text-green-600">Valor total (LTV)</p>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-black text-blue-700">{statsMap[selected.id]?.total??0}</p>
                    <p className="text-xs text-blue-600">Pedidos</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  {selected.email&&<div className="flex items-center gap-2 text-gray-600"><Mail className="w-3.5 h-3.5 text-gray-400"/>{selected.email}</div>}
                  {selected.telefono&&<div className="flex items-center gap-2 text-gray-600"><Phone className="w-3.5 h-3.5 text-gray-400"/>{selected.telefono}</div>}
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase mb-2">Historial de pedidos</p>
                  {(pedidos[selected.id]??[]).length===0?(
                    <p className="text-xs text-gray-400 text-center py-4">Sin pedidos</p>
                  ):(pedidos[selected.id]??[]).map((p:any)=>(
                    <div key={p.id} className="flex items-center gap-2 py-2 border-b border-gray-50">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-800">#{(p.numero_orden??p.id.slice(-8)).toUpperCase()}</p>
                        <p className="text-[11px] text-gray-400">{new Date(p.created_at).toLocaleDateString('es-DO')}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${ESTADO_COLOR[p.estado]??'bg-gray-100 text-gray-600'}`}>{p.estado}</span>
                      <span className="text-xs font-bold text-gray-700 shrink-0">RD${p.total?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
    </div>
  )
}
