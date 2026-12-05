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
import { WHATSAPP_AUTOMATIONS_ENABLED } from '@/lib/whatsapp'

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
    // No llamar al dispatcher mientras las automatizaciones estén pausadas.
    // Esto evita solicitudes innecesarias y errores 403 en producción.
    if (tipoWA && WHATSAPP_AUTOMATIONS_ENABLED && process.env.CRON_SECRET) {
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
      const { data: paymentResult, error: paymentError } = await sb.rpc('admin_record_order_payment', {
        p_order_id: order_id,
        p_monto: null,
        p_metodo: 'tarjeta',
        p_nota: 'Marcado pagado desde panel admin',
        p_notified: true,
        p_fill_remaining: true,
      })
      if (paymentError) {
        const status = paymentError.code === 'P0002' ? 404 : paymentError.code === '22023' ? 400 : paymentError.code === '55000' ? 409 : 500
        return NextResponse.json({ error: paymentError.message }, { status })
      }
      if (paymentResult?.already_paid) {
        return NextResponse.json({ error: 'El pedido ya estaba pagado', ...paymentResult }, { status: 409 })
      }

      const notification = paymentResult?.estado_avanzado
        ? await notificarEstadoPedido(order_id, 'pago_aprobado')
        : { email_cliente: 'skipped' }

      if (paymentResult?.cubrio_total) {
        const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
        if (WHATSAPP_AUTOMATIONS_ENABLED && process.env.CRON_SECRET) {
          await fetch(`${base}/api/wa/dispatch`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET },
            body: JSON.stringify({ tipo: 'pedido_pagado', order_id }),
          }).catch(err => console.error('[admin/pedidos marcar_pagado] wa/dispatch falló:', err))
        }
        fetch(`${base}/api/recompra/registrar`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(err => console.error('[admin/pedidos marcar_pagado] recompra/registrar falló:', err))
        fetch(`${base}/api/suscripciones/auto-crear`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(err => console.error('[admin/pedidos marcar_pagado] auto-crear suscripción falló:', err))
      }

      return NextResponse.json({ ok: true, ...paymentResult, notification })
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
      const notificar = body.notificar !== false

      if (!Number.isFinite(monto) || monto <= 0) return NextResponse.json({ error: 'Monto inválido' }, { status: 400 })
      if (!['efectivo', 'transferencia', 'tarjeta', 'otro', 'azul'].includes(metodo)) {
        return NextResponse.json({ error: 'Método inválido' }, { status: 400 })
      }

      const { data: paymentResult, error: paymentError } = await sb.rpc('admin_record_order_payment', {
        p_order_id: order_id,
        p_monto: monto,
        p_metodo: metodo,
        p_nota: nota,
        p_notified: notificar,
        p_fill_remaining: false,
      })
      if (paymentError) {
        const status = paymentError.code === 'P0002' ? 404 : paymentError.code === '22023' ? 400 : paymentError.code === '55000' ? 409 : 500
        return NextResponse.json({ error: paymentError.message }, { status })
      }
      if (paymentResult?.already_paid) {
        return NextResponse.json({ error: 'El pedido ya estaba pagado', ...paymentResult }, { status: 409 })
      }

      let notification: any = { email_cliente: 'skipped' }
      if (notificar && paymentResult?.cubrio_total) {
        notification = paymentResult.estado_avanzado
          ? await notificarEstadoPedido(order_id, 'pago_aprobado')
          : { email_cliente: 'skipped' }

        const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
        if (WHATSAPP_AUTOMATIONS_ENABLED && process.env.CRON_SECRET) {
          await fetch(`${base}/api/wa/dispatch`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET },
            body: JSON.stringify({ tipo: 'pedido_pagado', order_id }),
          }).catch(err => console.error('[admin/pedidos registrar_pago] wa/dispatch falló:', err))
        }
      }

      if (paymentResult?.cubrio_total) {
        const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
        fetch(`${base}/api/recompra/registrar`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(err => console.error('[admin/pedidos registrar_pago] recompra/registrar falló:', err))
        fetch(`${base}/api/suscripciones/auto-crear`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(err => console.error('[admin/pedidos registrar_pago] auto-crear suscripción falló:', err))
      }

      return NextResponse.json({ ok: true, ...paymentResult, notification })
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
