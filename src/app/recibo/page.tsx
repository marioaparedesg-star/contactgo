'use client'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'

function fmtSph(v: any) {
  if (v == null) return null
  const n = parseFloat(v)
  return n > 0 ? `+${n.toFixed(2)}` : n.toFixed(2)
}

function ReciboContent() {
  const params  = useSearchParams()
  // Acepta ?token=<public_token> (desde email — sin sesión requerida)
  // O     ?orden=<uuid>          (desde sesión web — backwards compat)
  const token   = params.get('token')
  const orderId = params.get('orden')

  const [order,   setOrder]   = useState<any>(null)
  const [items,   setItems]   = useState<any[]>([])
  const [pagos,   setPagos]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState<'not_found'|'invalid'|null>(null)
  const [retry,   setRetry]   = useState(0)

  useEffect(() => {
    // ── TEST / Preview ────────────────────────────────────────────────────
    if (orderId === 'TEST' || (!token && !orderId)) {
      setOrder({
        id: 'TEST-001',
        numero_orden: 'CG-TEST0001',
        cliente_nombre: 'Cliente de Prueba',
        cliente_email: 'cliente@ejemplo.com',
        cliente_telefono: '(809) 000-0000',
        direccion_texto: 'Calle Ejemplo #123, Santo Domingo',
        metodo_pago: 'tarjeta',
        pago_estado: 'pagado',
        total: 7360,
        envio: 200,
        descuento: 0,
        azul_auth_code: null, // nunca hardcodear códigos de autorización AZUL en el bundle público
        fecha: new Date().toISOString(),
      })
      setItems([
        { nombre: 'AIR OPTIX plus HydraGlyde Multifocal', cantidad: 1, precio: 6960, sph: -3.25, add_power: 'MID', ojo: 'OD' },
        { nombre: 'AIR OPTIX plus HydraGlyde Multifocal', cantidad: 1, precio: 6960, sph: -3.25, add_power: 'MID', ojo: 'OI' },
      ])
      setLoading(false)
      return
    }

    const sb = createClient()

    // ── Estrategia de búsqueda ────────────────────────────────────────────
    // 1. Si hay token → buscar por public_token (no requiere sesión)
    // 2. Si hay orderId → buscar por id (requiere sesión activa)
    // 3. Si ambos están → preferir token (más confiable desde email)

    const findOrder = async () => {
      if (token) {
        // Búsqueda por public_token via RPC SECURITY DEFINER
        // → no requiere sesión, solo devuelve campos no sensibles
        // → NO expone user_id, public_token, datos bancarios internos
        const { data, error: rpcErr } = await sb.rpc('get_order_by_public_token', {
          p_token: token,
        })
        if (!rpcErr && data && Array.isArray(data) && data.length > 0) return data[0]
        return null
      }
      // Búsqueda por UUID interno — requiere sesión activa (RLS estándar)
      const { data: byId } = await sb.from('orders').select('*').eq('id', orderId!).single()
      if (byId) return byId
      // Fallback: por numero_orden si alguien guarda el link con el número
      const { data: byNum } = await sb.from('orders').select('*').eq('numero_orden', orderId!).single()
      return byNum ?? null
    }

    const load = async () => {
      setLoading(true)
      setError(null)

      const orderData = await findOrder()

      if (!orderData) {
        // Si viene de email con token válido pero no encuentra → esperar y reintentar
        if (token && retry < 3) {
          setTimeout(() => setRetry(r => r + 1), 2500)
          return
        }
        setError('not_found')
        setLoading(false)
        return
      }

      // Los pedidos invitados consultan sus artículos mediante token público
      // de un solo pedido; las cuentas autenticadas usan RLS por propietario.
      const { data: its } = token
        ? await sb.rpc('get_order_items_by_public_token', { p_token: token })
        : await sb.from('order_items').select('*').eq('order_id', orderData.id)

      // Abonos/pagos aplicados a este pedido — para poder mostrar el
      // desglose real (cuánto se pagó, cuánto falta, y en qué fechas se
      // fueron aplicando los pagos) en vez de solo un PAGADO/PENDIENTE
      // binario. IMPORTANTE: order_payments solo tiene RLS para admins —
      // una consulta directa desde el navegador de un cliente sin sesión
      // de admin queda bloqueada en silencio. Se usan funciones
      // SECURITY DEFINER (mismo patrón que get_order_by_public_token) que
      // solo devuelven los pagos del pedido correcto, verificando dueño.
      const { data: pagosData } = token
        ? await sb.rpc('get_order_payments_by_public_token', { p_token: token })
        : await sb.rpc('get_order_payments_by_order_id', { p_order_id: orderData.id })

      setOrder(orderData)
      setItems(its ?? [])
      setPagos(pagosData ?? [])
      setLoading(false)
      // Analytics: receipt_viewed
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({
          event: 'receipt_viewed',
          order_id: orderData.id,
          numero_orden: orderData.numero_orden,
          pago_estado: orderData.pago_estado,
          via_token: Boolean(token),
        })
      }
    }

    load()
  }, [token, orderId, retry])

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'100vh',fontFamily:'Arial,sans-serif',gap:'12px'}}>
      <div style={{width:'40px',height:'40px',border:'3px solid #0d6efd',borderTopColor:'transparent',borderRadius:'50%',animation:'spin 0.9s linear infinite'}}/>
      <p style={{color:'#666',margin:0,fontSize:'14px'}}>Cargando comprobante...</p>
      {retry > 0 && <p style={{color:'#9ca3af',margin:0,fontSize:'12px'}}>Verificando pedido... intento {retry}/3</p>}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  // ── Error: no encontrado ──────────────────────────────────────────────────
  if (error === 'not_found' || (!order && !loading)) {
    // Logging temporal de intentos fallidos (client-side)
    if (typeof window !== 'undefined' && (token || orderId)) {
      const isExpired = !token && orderId  // link viejo sin token = posible enlace expirado
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: 'recibo_not_found',
        has_token: Boolean(token),
        has_orden: Boolean(orderId),
        retry_count: retry,
        is_legacy_link: isExpired,
      })
    }
    const isLegacyLink = !token && orderId  // link antiguo ?orden= sin sesión activa

    return (
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'100vh',fontFamily:'Arial,sans-serif',background:'#f9fafb',padding:'20px'}}>
        <div style={{background:'white',borderRadius:'16px',padding:'40px 32px',maxWidth:'420px',width:'100%',textAlign:'center',boxShadow:'0 4px 24px rgba(0,0,0,0.06)'}}>
          <div style={{fontSize:'48px',marginBottom:'16px'}}>{isLegacyLink ? '' : ''}</div>
          <h2 style={{color:'#1a1a1a',marginBottom:'8px',fontSize:'20px',fontWeight:'800'}}>
            {isLegacyLink ? 'Enlace expirado o inválido' : 'Estamos verificando tu pedido'}
          </h2>
          <p style={{color:'#6b7280',fontSize:'14px',lineHeight:'1.6',marginBottom:'24px'}}>
            {isLegacyLink
              ? 'El enlace de este comprobante ha expirado o es inválido. Inicia sesión en tu cuenta para ver tu historial de pedidos, o contáctanos para ayudarte.'
              : 'Si acabas de realizar tu pago, el comprobante puede tardar unos minutos. Si el problema persiste, contáctanos.'}
          </p>
          <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
            {!isLegacyLink && (
              <button
                onClick={() => { setLoading(true); setError(null); setRetry(r => r + 1) }}
                style={{background:'#0d6efd',color:'white',border:'none',padding:'12px 20px',borderRadius:'10px',cursor:'pointer',fontWeight:'700',fontSize:'14px'}}
              >
                 Reintentar
              </button>
            )}
            <a
              href="https://wa.me/18096942268?text=Hola%2C+no+puedo+ver+mi+comprobante+de+pago"
              target="_blank" rel="noopener noreferrer"
              style={{display:'block',background:'#16a34a',color:'white',textDecoration:'none',padding:'12px 20px',borderRadius:'10px',fontWeight:'700',fontSize:'14px'}}
            >
               Contactar soporte por WhatsApp
            </a>
            <Link
              href="/cuenta"
              style={{display:'block',background:'#f3f4f6',color:'#374151',textDecoration:'none',padding:'12px 20px',borderRadius:'10px',fontSize:'14px',fontWeight:'600'}}
            >
               Ir a Mis Pedidos
            </Link>
            <Link
              href="/"
              style={{display:'block',color:'#9ca3af',textDecoration:'none',padding:'8px 0',fontSize:'13px'}}
            >
              Ir al inicio
            </Link>
          </div>
          <p style={{color:'#d1d5db',fontSize:'11px',marginTop:'20px',marginBottom:0}}>
            ContactGo · (809) 694-2268 · info@contactgo.net
          </p>
        </div>
      </div>
    )
  }

  const fecha = new Date(order.fecha || order.updated_at || Date.now())
  const totalReal         = order.total ?? 0
  const ciudadDestino = String(order.ciudad ?? order.provincia ?? '').toLowerCase()
  const envio              = order.envio ?? (ciudadDestino.includes('santo domingo') || ciudadDestino.includes('distrito nacional') ? 250 : 350)
  const descuento           = order.descuento ?? 0

  // Desglose real de pago — a pedido explícito de Mario (2026-09-10):
  // antes el recibo solo decía "PAGADO" o "PENDIENTE" sin mostrar cuánto
  // se abonó ni las fechas. Ahora, si el pedido ya está 100% pagado, se
  // suman los montos y fechas de cada abono real; si no hay abonos
  // individuales registrados (ej. se pagó completo de una sola vez por
  // AZUL), se usa la fecha del pedido como única fecha de pago.
  const montoPagado = order.pago_estado === 'pagado'
    ? totalReal
    : pagos.reduce((s:number, p:any) => s + Number(p.monto ?? 0), 0)
  const saldoPendiente = Math.max(0, totalReal - montoPagado)
  const fechasDePago = pagos.length > 0
    ? pagos.map((p:any) => new Date(p.created_at))
    : (order.pago_estado === 'pagado' ? [fecha] : [])

  const rd = (n: number) => 'RD$' + Number(n || 0).toLocaleString('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const AZUL = '#002455', TURQ = '#01B2B7', TEXTO = '#172033', GRIS = '#64748B', BORDE = '#E5EAF0'
  const estadoOk = order.pago_estado === 'pagado'
  const fechaTexto = fecha.toLocaleDateString('es-DO', { day: '2-digit', month: 'long', year: 'numeric' })
  return (
    <>
      <style>{`
        @media print { .no-print { display: none !important; } body { background: #fff !important; } .recibo-card { box-shadow: none !important; border: 0 !important; } }
        .recibo-wrap { padding: 28px 14px; background: #F5F7FA; min-height: 100vh; font-family: Arial, Helvetica, sans-serif; color: ${TEXTO}; }
        .recibo-card { max-width: 760px; margin: 0 auto; background: #fff; border-radius: 18px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,36,85,.08); border: 1px solid ${BORDE}; }
        .recibo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .recibo-item { display: grid; grid-template-columns: 78px 1fr auto; gap: 14px; align-items: center; padding: 14px 0; border-bottom: 1px solid ${BORDE}; }
        .recibo-foto { width: 78px; height: 78px; border-radius: 12px; background: #F4F8FA; border: 1px solid ${BORDE}; object-fit: contain; }
        @media (max-width: 560px) {
          .recibo-grid { grid-template-columns: 1fr; }
          .recibo-item { grid-template-columns: 64px 1fr; }
          .recibo-item .recibo-precio { grid-column: 2; text-align: left !important; }
          .recibo-foto { width: 64px; height: 64px; }
          .recibo-head { flex-direction: column; align-items: flex-start !important; gap: 12px; }
        }
      `}</style>
      <div className="recibo-wrap">
        <div className="recibo-card">
          <div style={{ padding: '26px 30px 20px', borderBottom: `3px solid ${TURQ}` }} className="recibo-head">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }} className="recibo-head">
              <img src="/logo.png" alt="ContactGo" width={180} height={30} style={{ display: 'block', width: 180, height: 'auto' }} />
              <div style={{ textAlign: 'right' }}>
                <h1 style={{ margin: 0, fontSize: 11, letterSpacing: 1.5, fontWeight: 800, color: AZUL }}>COMPROBANTE DE COMPRA</h1>
                <div style={{ marginTop: 4, fontSize: 13, color: GRIS }}>Pedido <strong style={{ color: AZUL }}>{order.numero_orden}</strong></div>
                <div style={{ marginTop: 2, fontSize: 12, color: GRIS }}>{fechaTexto}</div>
              </div>
            </div>
          </div>

          <div style={{ padding: '18px 30px 6px' }}>
            <span style={{ display: 'inline-block', padding: '6px 12px', borderRadius: 999, fontSize: 11, fontWeight: 800, letterSpacing: 0.8, background: estadoOk ? '#E7F8F1' : '#FEF3C7', color: estadoOk ? '#087F5B' : '#92400E' }}>
              {estadoOk ? 'PAGO APROBADO' : 'PAGO PENDIENTE'}
            </span>
          </div>

          <div style={{ padding: '14px 30px 4px' }} className="recibo-grid">
            <div>
              <div style={{ fontSize: 10, letterSpacing: 1.2, fontWeight: 800, color: GRIS }}>CLIENTE</div>
              <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, color: AZUL }}>{order.cliente_nombre}</div>
              {order.direccion_texto && <div style={{ marginTop: 4, fontSize: 13, lineHeight: 1.5 }}>{order.direccion_texto}</div>}
              <div style={{ marginTop: 4, fontSize: 12, color: GRIS }}>{order.cliente_email}{order.cliente_telefono ? ' · ' + order.cliente_telefono : ''}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, letterSpacing: 1.2, fontWeight: 800, color: GRIS }}>PAGO</div>
              <div style={{ marginTop: 6, fontSize: 13 }}>Método: <strong>{order.metodo_pago === 'tarjeta' ? 'Tarjeta' : order.metodo_pago}</strong></div>
              {order.pagado_en && <div style={{ marginTop: 4, fontSize: 12, color: GRIS }}>Pagado el {new Date(order.pagado_en).toLocaleString('es-DO', { dateStyle: 'medium', timeStyle: 'short' })}</div>}
              {saldoPendiente > 0 && <div style={{ marginTop: 4, fontSize: 12, color: '#B45309', fontWeight: 700 }}>Saldo pendiente: {rd(saldoPendiente)}</div>}
            </div>
          </div>

          <div style={{ padding: '22px 30px 0' }}>
            <div style={{ fontSize: 10, letterSpacing: 1.2, fontWeight: 800, color: GRIS, marginBottom: 4 }}>DETALLE DEL PEDIDO</div>
            {items.map((it: any, i: number) => (
              <div key={i} className="recibo-item">
                {it.imagen_url ? <img className="recibo-foto" src={it.imagen_url} alt={it.nombre} /> : <div className="recibo-foto" />}
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: AZUL }}>{it.nombre}</div>
                  {(it.sph_od || it.sph_oi) && <div style={{ marginTop: 4, fontSize: 12, color: GRIS }}>OD {fmtSph(it.sph_od)} · OI {fmtSph(it.sph_oi)}</div>}
                  <div style={{ marginTop: 3, fontSize: 12, color: GRIS }}>Cantidad: {it.cantidad}</div>
                </div>
                <div className="recibo-precio" style={{ textAlign: 'right', fontSize: 14, fontWeight: 800, color: AZUL, whiteSpace: 'nowrap' }}>{rd(Number(it.precio) * Number(it.cantidad || 1))}</div>
              </div>
            ))}
          </div>

          <div style={{ padding: '16px 30px 4px' }}>
            <div style={{ marginLeft: 'auto', maxWidth: 320 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: 13 }}><span>Envío</span><span>{rd(envio)}</span></div>
              {descuento > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: 13, color: '#087F5B' }}><span>Descuento</span><span>-{rd(descuento)}</span></div>}
              <div style={{ height: 1, background: BORDE, margin: '6px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
                <span style={{ fontSize: 15, fontWeight: 800, color: AZUL }}>Total</span>
                <span style={{ fontSize: 18, fontWeight: 800, color: AZUL }}>{rd(totalReal)}</span>
              </div>
              {montoPagado > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#087F5B' }}><span>Pagado</span><span>{rd(montoPagado)}</span></div>}
            </div>
          </div>

          <div className="no-print" style={{ textAlign: 'center', padding: '20px 30px 4px' }}>
            <button onClick={() => window.print()} style={{ padding: '11px 20px', borderRadius: 10, border: `1px solid ${TURQ}`, background: '#fff', color: AZUL, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Imprimir o guardar en PDF</button>
          </div>

          <div style={{ padding: '18px 30px 24px', marginTop: 14, borderTop: `1px solid ${BORDE}`, fontSize: 11, lineHeight: 1.6, color: GRIS, textAlign: 'center' }}>
            <strong style={{ color: AZUL }}>ContactGo</strong> · contactgo.net · info@contactgo.net · WhatsApp +1 (809) 694-2268<br />
            Este comprobante es prueba de pago. Moneda: peso dominicano (RD$).<br />
            Cajas selladas y sin abrir: cambio o devolución dentro de 7 días de la entrega. Tóricos: corrección o cancelación dentro de 48 horas desde la confirmación.<br />
            Los lentes de contacto son dispositivos médicos: úselos según la prescripción y las instrucciones del fabricante.
          </div>
        </div>
      </div>
    </>
  )
}

export default function ReciboPage() {
  return (
    <Suspense fallback={
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'100vh'}}>
        <p>Cargando comprobante...</p>
      </div>
    }>
      <ReciboContent />
    </Suspense>
  )
}
