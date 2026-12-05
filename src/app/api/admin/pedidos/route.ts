// ============================================================
// ContactGo — POST /api/admin/pedidos
// Acciones de admin sobre pedidos con service role (evita bloqueos de RLS desde el navegador).
// acciones: cambiar_estado | marcar_pagado | registrar_pago | listar_pagos | cancelar | eliminar
//           | agregar_item | eliminar_item | editar_item_precio
// ============================================================
import { guardRequest } from '@/lib/api-guard'
import { requireAdmin } from '@/lib/admin-guard'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSb() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

async function notificarEstadoPedido(order_id: string, nuevo_estado: string) {
  try {
    const { enviarNotificacionPedido } = await import('@/lib/email/order-notifications')
    const notification = await enviarNotificacionPedido(
      order_id,
      nuevo_estado === 'pago_aprobado' ? 'pago_aprobado' : 'estado_cambio',
      nuevo_estado
    )

    // Preserve the existing WhatsApp state notification without a public
    // /api/notify hop. wa/dispatch still requires the shared internal secret.
    const waTypes: Record<string, string> = {
      recibido: 'estado_recibido',
      pago_aprobado: 'estado_pago_aprobado',
      confirmado: 'estado_confirmado',
      preparando: 'estado_preparando',
      fabricante: 'estado_fabricante',
      enviado: 'estado_enviado',
      transito: 'estado_transito',
      entregado: 'estado_entregado',
      cancelado: 'estado_cancelado',
    }
    const tipoWA = waTypes[nuevo_estado]
    if (tipoWA && process.env.CRON_SECRET) {
      const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
      try {
        const response = await fetch(`${base}/api/wa/dispatch`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET },
          body: JSON.stringify({ tipo: tipoWA, order_id }),
        })
        if (!response.ok) console.error('[admin/pedidos] WA estado falló:', response.status)
      } catch (error) {
        console.error('[admin/pedidos] WA estado error:', error)
      }
    }
    return notification
  } catch (error) {
    console.error('[admin/pedidos] error enviando notificación:', error)
    return { email_cliente: 'error', error: 'No se pudo enviar la notificación' }
  }
}

// GET: lista administrativa de pedidos desde servidor con service role.
// requireAdmin valida sesión, UUID principal, rol y cuenta activa antes de consultar.
export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin()
    if (auth.ok === false) return auth.response

    const sb = getSb()
    const { data, error } = await sb
      .from('orders')
      .select('id,numero_orden,estado,pago_estado,total,subtotal,envio,descuento,metodo_pago,pago_referencia,cliente_nombre,cliente_email,cliente_telefono,cliente_cedula,cliente_fecha_nacimiento,direccion_texto,ciudad,canal,created_at,fecha,ncf,ncf_tipo,azul_auth_code,azul_order_id,azul_iso_code,azul_rrn,azul_order_number,pagado_en,lat,lng,notas_admin,es_prueba')
      .not('numero_orden', 'like', 'CG-TEST%')
      .order('created_at', { ascending: false })
      .limit(200)

    if (error) {
      console.error('[admin/pedidos GET] error cargando pedidos:', error.message)
      return NextResponse.json({ error: 'No se pudieron cargar los pedidos' }, { status: 500 })
    }
    return NextResponse.json({ pedidos: data ?? [] }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err: any) {
    console.error('[admin/pedidos GET] error:', err?.message)
    return NextResponse.json({ error: 'Error interno al cargar pedidos' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const guardErr = guardRequest(req, { limitPerMin: 60, requireOrigin: false })
    if (guardErr) return guardErr

    const auth = await requireAdmin()
    if (auth.ok === false) return auth.response

    const body = await req.json()
    const { accion, order_id, nuevo_estado } = body
    if (!order_id) return NextResponse.json({ error: 'order_id requerido' }, { status: 400 })

    const sb = getSb()

    if (accion === 'cambiar_estado') {
      if (!nuevo_estado) return NextResponse.json({ error: 'nuevo_estado requerido' }, { status: 400 })
      const estadosPermitidos = ['recibido', 'pago_aprobado', 'confirmado', 'preparando', 'fabricante', 'transito', 'enviado', 'entregado', 'cancelado']
      if (!estadosPermitidos.includes(String(nuevo_estado))) {
        return NextResponse.json({ error: 'Estado de pedido no válido' }, { status: 400 })
      }

      const { data: estadoActual, error: readError } = await sb
        .from('orders').select('estado, entregado_at').eq('id', order_id).single()
      if (readError || !estadoActual) {
        return NextResponse.json({ error: 'Pedido no encontrado' }, { status: 404 })
      }

      const updateData: Record<string, any> = { estado: nuevo_estado }
      if (nuevo_estado === 'entregado' && estadoActual.estado !== 'entregado' && !estadoActual.entregado_at) updateData.entregado_at = new Date().toISOString()
      const { error } = await sb.from('orders').update(updateData).eq('id', order_id)
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })

      // Usar el invocador interno autenticado. No hacer fetch directo con Origin:
      // en producción esa llamada estaba entrando por el guard público y devolvía 403.
      const notification = estadoActual.estado !== nuevo_estado
        ? await notificarEstadoPedido(order_id, nuevo_estado)
        : { email_cliente: 'skipped' }

      return NextResponse.json({ ok: true, notification })
    }

    if (accion === 'marcar_pagado') {
      // FIX (2026-09-16): esta acción nunca creaba el movimiento de caja
      // correspondiente — a diferencia de registrar_pago, que sí lo hace.
      // Resultado real encontrado: 11 pedidos marcados "pagado" por aquí
      // sumando RD$62,288 que nunca aparecieron en Caja ni en "Por cobrar"
      // (porque el sistema asumía que ya estaban 100% cobrados). Ahora
      // también inserta en cash_movements, y usa la misma lógica de no
      // retroceder la etapa del pedido que ya se corrigió en registrar_pago.
      const { data: orderActual } = await sb.from('orders').select('numero_orden, total, estado').eq('id', order_id).single()
      if (!orderActual) return NextResponse.json({ error: 'Pedido no encontrado' }, { status: 404 })

      const ETAPAS_ORDEN = ['recibido', 'pago_aprobado', 'preparando', 'fabricante', 'transito', 'entregado']
      const debeAvanzarAPagoAprobado = orderActual.estado === 'recibido' || !ETAPAS_ORDEN.includes(orderActual.estado)
      const updateData: Record<string, any> = { pago_estado: 'pagado', pagado_en: new Date().toISOString() }
      if (debeAvanzarAPagoAprobado) updateData.estado = 'pago_aprobado'

      const { error } = await sb.from('orders').update(updateData).eq('id', order_id)
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })

      await sb.from('cash_movements').insert({
        tipo: 'ingreso', categoria: 'venta',
        descripcion: `Venta ${orderActual.numero_orden} (marcado pagado)`,
        monto: orderActual.total, metodo: 'tarjeta', referencia: orderActual.numero_orden,
        order_id, fecha: new Date().toISOString().split('T')[0],
      }).then(({ error }) => {
        if (error) console.error('[marcar_pagado] cash_movements insert falló (no bloquea):', error.message)
      })

      const notification = debeAvanzarAPagoAprobado
        ? await notificarEstadoPedido(order_id, 'pago_aprobado')
        : { email_cliente: 'skipped' }

      return NextResponse.json({ ok: true, notification })
    }

    // ── Registrar pago o abono parcial ──────────────────────────────────
    // Reemplaza a marcar_pagado para casos que necesitan control fino:
    //   - Pagos parciales (cliente pagó 50%, resto contra entrega)
    //   - Marcar como pagado SIN notificar al cliente
    //   - Trazabilidad completa de pagos por método
    if (accion === 'registrar_pago') {
      const monto = Number(body.monto)
      const metodo = String(body.metodo ?? 'efectivo')
      const nota = body.nota ? String(body.nota).slice(0, 500) : null
      const notificar = body.notificar !== false // default true

      if (!monto || monto <= 0) return NextResponse.json({ error: 'Monto inválido' }, { status: 400 })
      if (!['efectivo', 'transferencia', 'tarjeta', 'otro', 'azul'].includes(metodo)) {
        return NextResponse.json({ error: 'Método inválido' }, { status: 400 })
      }

      // Traer orden actual + suma de pagos previos
      const { data: order, error: orderErr } = await sb.from('orders')
        .select('id, numero_orden, total, pago_estado, estado')
        .eq('id', order_id).single()
      if (orderErr || !order) return NextResponse.json({ error: 'Pedido no encontrado' }, { status: 404 })

      const { data: pagosPrevios } = await sb.from('order_payments')
        .select('monto').eq('order_id', order_id)
      const totalPagadoPrevio = (pagosPrevios ?? []).reduce((s, p: any) => s + Number(p.monto), 0)
      const totalPagadoNuevo = totalPagadoPrevio + monto

      // No permitir exceder el total del pedido (evita errores de captura)
      if (totalPagadoNuevo > Number(order.total) + 0.01) {
        return NextResponse.json({
          error: `El pago excede el total. Ya pagado: RD$${totalPagadoPrevio.toLocaleString()} · Total pedido: RD$${Number(order.total).toLocaleString()} · Puedes registrar hasta RD$${(Number(order.total) - totalPagadoPrevio).toLocaleString()}`
        }, { status: 400 })
      }

      // Insertar el pago
      const { error: payErr } = await sb.from('order_payments').insert({
        order_id, monto, metodo, nota, notified: notificar,
      })
      if (payErr) return NextResponse.json({ error: payErr.message }, { status: 500 })

      // Registrar el movimiento de caja INMEDIATAMENTE.
      // Esto asegura que abonos parciales aparezcan en las ventas del día
      // aunque la orden siga en 'pendiente'. Sin esto, el dinero real cobrado
      // no aparecería en /admin/caja hasta completar el 100%.
      const notaCaja = `Venta ${order.numero_orden}${nota ? ` — ${nota}` : ''}${totalPagadoNuevo < Number(order.total) - 0.5 ? ' (abono parcial)' : ''}`
      await sb.from('cash_movements').insert({
        tipo: 'ingreso',
        categoria: 'venta',
        descripcion: notaCaja,
        monto,
        metodo,
        referencia: order.numero_orden,
        order_id,
        fecha: new Date().toISOString().split('T')[0],
      }).then(({ error }) => {
        if (error) console.error('[registrar_pago] cash_movements insert falló (no bloquea):', error.message)
      })

      // Determinar si el pedido queda totalmente pagado (tolerancia RD$1)
      const totalPedido = Number(order.total)
      const cubrio100 = totalPagadoNuevo >= totalPedido - 0.5
      const nuevoPagoEstado = cubrio100 ? 'pagado' : 'pendiente'

      // Solo cambiamos el estado del pedido si:
      //   - Se completó el 100% → pagado + confirmado
      //   - Sigue en pendiente → no hacemos nada
      // FIX (2026-09-09): antes esto ponía SIEMPRE estado:'confirmado' al
      // completar el 100% del pago — sin importar si el pedido ya había
      // avanzado más en el flujo (ej. ya marcado 'entregado' manualmente).
      // Registrar el pago después de la entrega revertía el pedido a una
      // etapa anterior. Además 'confirmado' ni siquiera es uno de los 6
      // estados reales que usa el resto del admin (recibido/pago_aprobado/
      // preparando/fabricante/transito/entregado) — era un valor huérfano.
      // Ahora solo avanza la etapa si el pedido sigue en 'recibido' (el
      // punto de partida); si ya está más adelante en el flujo (o ya
      // entregado), el pago se registra pero la etapa NUNCA retrocede.
      const ETAPAS_ORDEN = ['recibido', 'pago_aprobado', 'preparando', 'fabricante', 'transito', 'entregado']
      const etapaActualIdx = ETAPAS_ORDEN.indexOf(order.estado)
      const debeAvanzarAPagoAprobado = order.estado === 'recibido' || etapaActualIdx === -1

      if (cubrio100) {
        const updateData: Record<string, any> = { pago_estado: 'pagado', pagado_en: new Date().toISOString() }
        if (debeAvanzarAPagoAprobado) updateData.estado = 'pago_aprobado'
        await sb.from('orders').update(updateData).eq('id', order_id)
      }

      // Notificar al cliente solo si el usuario lo pidió Y el pedido llegó a 100%.
      // El resultado se devuelve al panel para distinguir envío aceptado de fallo.
      let notification: any = { email_cliente: 'skipped' }
      if (notificar && cubrio100) {
        notification = debeAvanzarAPagoAprobado
          ? await notificarEstadoPedido(order_id, 'pago_aprobado')
          : { email_cliente: 'skipped' }
        const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'

        // Confirmación completa de pedido por WhatsApp (nombre + # orden + productos + total).
        // Antes solo se enviaba automáticamente para pagos AZUL vía /confirmacion — los pedidos
        // pagados manualmente aquí (venta WhatsApp, transferencia, efectivo) nunca la recibían.
        // Tiene dedup incorporado por evento_id, así que es seguro llamarla siempre sin
        // riesgo de duplicar el mensaje si ya se envió por otra vía.
        await fetch(`${base}/api/wa/dispatch`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET ?? '' },
          body: JSON.stringify({ tipo: 'pedido_pagado', order_id }),
        }).catch(err => console.error('[admin/pedidos registrar_pago] wa/dispatch falló:', err))
      }

      // Registrar recordatorios de recompra (7/3/0 días antes de que se acaben los lentes)
      // SIEMPRE que el pedido se complete al 100%, sin importar el canal ni el toggle de
      // notificar — son recordatorios de un evento futuro (reponer producto), no una
      // notificación de esta compra. Antes solo se registraba para pagos AZUL vía
      // /confirmacion, dejando fuera pedidos de venta WhatsApp y pagos manuales — que
      // es la mayoría del volumen real. Tiene dedup incorporado por order_id.
      if (cubrio100) {
        const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
        fetch(`${base}/api/recompra/registrar`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(err => console.error('[admin/pedidos registrar_pago] recompra/registrar falló:', err))

        // Reposición automática: crea la suscripción calculando la duración
        // exacta según producto × cantidad — sin que el cliente tenga que
        // elegir nada manualmente. Ver /api/suscripciones/auto-crear.
        fetch(`${base}/api/suscripciones/auto-crear`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(err => console.error('[admin/pedidos registrar_pago] auto-crear suscripcion falló:', err))
      }

      return NextResponse.json({
        ok: true,
        pago_estado: nuevoPagoEstado,
        estado: debeAvanzarAPagoAprobado && cubrio100 ? 'pago_aprobado' : order.estado,
        total_pagado: totalPagadoNuevo,
        total_pedido: totalPedido,
        cubrio_total: cubrio100,
        pendiente: Math.max(0, totalPedido - totalPagadoNuevo),
        notification,
      })
    }

    // Consulta: obtener historial de pagos de un pedido
    if (accion === 'listar_pagos') {
      const { data, error } = await sb.from('order_payments')
        .select('id, monto, metodo, nota, notified, created_at')
        .eq('order_id', order_id)
        .order('created_at', { ascending: true })
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      return NextResponse.json({ ok: true, pagos: data ?? [] })
    }

    if (accion === 'cancelar') {
      // NOTA: el check constraint orders_pago_estado_check solo permite:
      // pendiente | pagado | declinado | verificado | rechazado.
      // Usamos 'declinado' (semanticamente = pago no completado) — antes
      // intentaba 'cancelado' y fallaba silenciosamente.
      const { data: order, error } = await sb.from('orders')
        .update({ estado: 'cancelado', pago_estado: 'declinado' })
        .eq('id', order_id)
        .select('numero_orden, cliente_telefono, cliente_email')
        .single()
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })

      // Notificar al cliente (WhatsApp + email) — server-side para no depender del frontend.
      // Falla silenciosa: si notify no responde no bloqueamos la cancelación.
      const notification = await notificarEstadoPedido(order_id, 'cancelado')

      return NextResponse.json({ ok: true, order, notification })
    }

    if (accion === 'eliminar') {
      // Elimina items primero (FK), luego la orden. Solo para limpieza de pruebas.
      await sb.from('order_items').delete().eq('order_id', order_id)
      await sb.from('venta_whatsapp_links').update({ order_id: null }).eq('order_id', order_id)
      const { error } = await sb.from('orders').delete().eq('id', order_id)
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      return NextResponse.json({ ok: true })
    }

    // ── Editar productos de un pedido YA CREADO (agregar/quitar/cambiar
    // precio) — a propósito NO cambia orders.estado ni orders.pago_estado,
    // y NUNCA llama a /api/notify. Es un ajuste interno silencioso: el
    // pedido sigue tal como el cliente lo ve (pagado sigue pagado, el
    // estado de preparación no se toca), solo cambia qué se va a preparar.
    // Las tres acciones recalculan orders.subtotal/total desde cero sumando
    // order_items real, para que nunca queden desincronizados.
    async function recalcularTotales(orderId: string) {
      const { data: items } = await sb.from('order_items').select('subtotal').eq('order_id', orderId)
      const nuevoSubtotal = (items ?? []).reduce((s, i: any) => s + Number(i.subtotal ?? 0), 0)
      const { data: ord } = await sb.from('orders').select('envio, descuento').eq('id', orderId).single()
      const envio = Number(ord?.envio ?? 0)
      const descuento = Number(ord?.descuento ?? 0)
      const nuevoTotal = nuevoSubtotal + envio - descuento
      await sb.from('orders').update({ subtotal: nuevoSubtotal, total: nuevoTotal }).eq('id', orderId)
      return nuevoTotal
    }

    if (accion === 'agregar_item') {
      const { nombre, precio, cantidad, product_id, sph, cyl, axis, add_power, ojo_mode } = body
      if (!nombre || precio == null) return NextResponse.json({ error: 'nombre y precio requeridos' }, { status: 400 })
      if (product_id) {
        const { data: product } = await sb.from('products').select('id,activo,archivado').eq('id', product_id).maybeSingle()
        if (!product || !product.activo || product.archivado) return NextResponse.json({ error: 'Este producto ya no está disponible.' }, { status: 400 })
      }
      const { error } = await sb.from('order_items').insert({
        order_id, nombre, precio: Number(precio), cantidad: Number(cantidad) || 1,
        product_id: product_id || null, precio_original: Number(precio),
        sph: sph || null, cyl: cyl || null, axis: axis || null, add_power: add_power || null,
        ojo_mode: ojo_mode || 'AMBOS',
      })
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      const nuevoTotal = await recalcularTotales(order_id)
      return NextResponse.json({ ok: true, nuevoTotal })
    }

    if (accion === 'eliminar_item') {
      const { item_id } = body
      if (!item_id) return NextResponse.json({ error: 'item_id requerido' }, { status: 400 })
      const { error } = await sb.from('order_items').delete().eq('id', item_id).eq('order_id', order_id)
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      const nuevoTotal = await recalcularTotales(order_id)
      return NextResponse.json({ ok: true, nuevoTotal })
    }

    if (accion === 'editar_item') {
      const { item_id, nombre, precio, cantidad, product_id } = body
      if (!item_id) return NextResponse.json({ error: 'item_id requerido' }, { status: 400 })
      const updateData: Record<string, any> = {}
      if (nombre != null) updateData.nombre = nombre
      if (precio != null) updateData.precio = Number(precio)
      if (cantidad != null) updateData.cantidad = Number(cantidad)
      if (product_id !== undefined) updateData.product_id = product_id || null
      const { error } = await sb.from('order_items').update(updateData).eq('id', item_id).eq('order_id', order_id)
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      const nuevoTotal = await recalcularTotales(order_id)
      return NextResponse.json({ ok: true, nuevoTotal })
    }

    return NextResponse.json({ error: 'Acción inválida' }, { status: 400 })
  } catch (err: any) {
    console.error('[admin/pedidos]', err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
