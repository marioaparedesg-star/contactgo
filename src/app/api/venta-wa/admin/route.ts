// ============================================================
// ContactGo — /api/venta-wa/admin
// GET  → lista de links de venta WhatsApp con su orden asociada
// POST → acciones: marcar_pagado | cancelar_link
// ============================================================
import { guardRequest } from '@/lib/api-guard'
import { requireAdmin } from '@/lib/admin-guard'
import { WHATSAPP_AUTOMATIONS_ENABLED } from '@/lib/whatsapp'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSb() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin()
    if (auth.ok === false) return auth.response

    const sb = getSb()
    const { data: links, error } = await sb
      .from('venta_whatsapp_links')
      .select('id, token, items, subtotal, envio, total, estado, order_id, notas, created_at, expires_at, completado_at')
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    // Traer info de órdenes asociadas
    const orderIds = (links ?? []).map(l => l.order_id).filter(Boolean)
    let ordersMap: Record<string, any> = {}
    const itemsMap: Record<string, any[]> = {}
    if (orderIds.length) {
      const { data: orders } = await sb
        .from('orders')
        .select('id, numero_orden, cliente_nombre, cliente_telefono, cliente_email, pago_estado, estado, total')
        .in('id', orderIds)
      ordersMap = Object.fromEntries((orders ?? []).map(o => [o.id, o]))

      const { data: orderItems } = await sb
        .from('order_items')
        .select('id, order_id, nombre, precio, cantidad')
        .in('order_id', orderIds)
      for (const it of orderItems ?? []) {
        if (!itemsMap[it.order_id]) itemsMap[it.order_id] = []
        itemsMap[it.order_id].push(it)
      }
    }

    return NextResponse.json({
      links: (links ?? []).map(l => ({
        ...l,
        url: `${BASE}/venta/${l.token}`,
        order: l.order_id ? ordersMap[l.order_id] ?? null : null,
        orderItems: l.order_id ? (itemsMap[l.order_id] ?? []) : null,
      })),
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const guardErr = guardRequest(req, { limitPerMin: 30, requireOrigin: false })
    if (guardErr) return guardErr

    const auth = await requireAdmin()
    if (auth.ok === false) return auth.response

    const body = await req.json()
    const { accion, link_id, order_id } = body
    const sb = getSb()

    if (accion === 'cancelar_link' && link_id) {
      const { error } = await sb
        .from('venta_whatsapp_links')
        .update({ estado: 'cancelado' })
        .eq('id', link_id)
        .eq('estado', 'pendiente')
      if (error) return NextResponse.json({ error: error.message }, { status: 500 })
      return NextResponse.json({ ok: true })
    }

    if (accion === 'marcar_pagado' && order_id) {
      const { data: paymentResult, error: paymentError } = await sb.rpc('admin_record_order_payment', {
        p_order_id: order_id,
        p_monto: null,
        p_metodo: 'tarjeta',
        p_nota: 'Marcado pagado desde venta WhatsApp',
        p_notified: true,
        p_fill_remaining: true,
      })
      if (paymentError) {
        const status = paymentError.code === 'P0002' ? 404 : paymentError.code === '22023' ? 400 : paymentError.code === '55000' ? 409 : 500
        return NextResponse.json({ error: paymentError.message }, { status })
      }
      if (paymentResult?.already_paid) {
        return NextResponse.json({ error: 'La orden ya estaba marcada como pagada' }, { status: 409 })
      }

      let notification: any = { email_cliente: 'skipped' }
      if (paymentResult?.estado_avanzado) {
        try {
          const { enviarNotificacionPedido } = await import('@/lib/email/order-notifications')
          notification = await enviarNotificacionPedido(order_id, 'pago_aprobado', 'pago_aprobado')
        } catch (error) {
          console.error('[venta-wa marcar_pagado] Error notificando pago:', error)
          notification = { email_cliente: 'error' }
        }
      }

      if (paymentResult?.cubrio_total) {
        if (WHATSAPP_AUTOMATIONS_ENABLED && process.env.CRON_SECRET) {
          fetch(`${BASE}/api/wa/dispatch`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET },
            body: JSON.stringify({ tipo: 'pedido_pagado', order_id }),
          }).catch(error => console.error('[venta-wa marcar_pagado] wa/dispatch falló:', error))
        }
        fetch(`${BASE}/api/recompra/registrar`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(error => console.error('[venta-wa marcar_pagado] recompra/registrar falló:', error))
        fetch(`${BASE}/api/suscripciones/auto-crear`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id }),
        }).catch(error => console.error('[venta-wa marcar_pagado] auto-crear suscripción falló:', error))
      }

      return NextResponse.json({
        ok: true,
        numero_orden: paymentResult.numero_orden,
        ...paymentResult,
        notification,
      })
    }

    // Agregar un producto adicional — funciona en un link AÚN pendiente (el cliente
    // todavía no llenó sus datos, así que verá el producto nuevo cuando abra su link)
    // o en una orden YA creada (se agrega a order_items y se recalcula el total).
    // Bloqueado si la orden ya está pagada, para no alterar un cobro ya procesado.
    if (accion === 'agregar_item') {
      const { product_id, cantidad = 1, precio: precioOverride } = body
      if (!product_id) return NextResponse.json({ error: 'product_id requerido' }, { status: 400 })

      const { data: producto, error: prodErr } = await sb
        .from('products')
        .select('id, nombre, precio')
        .eq('id', product_id)
        .single()
      if (prodErr || !producto) return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 })

      const precioFinal = precioOverride != null && Number(precioOverride) > 0 ? Number(precioOverride) : Number(producto.precio)
      const cantidadFinal = Math.max(1, Number(cantidad))

      // Caso 1: la orden ya existe (el cliente ya llenó sus datos)
      if (order_id) {
        const { data: order, error: orderErr } = await sb
          .from('orders')
          .select('id, numero_orden, subtotal, envio, total, pago_estado, cliente_telefono, cliente_nombre')
          .eq('id', order_id)
          .single()
        if (orderErr || !order) return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 })
        if (order.pago_estado === 'pagado') {
          return NextResponse.json({ error: 'Esta orden ya está pagada — no se puede modificar. Crea un pedido nuevo para productos adicionales.' }, { status: 409 })
        }

        const { error: itemErr } = await sb.from('order_items').insert({
          order_id: order.id,
          product_id: producto.id,
          nombre: producto.nombre,
          precio: precioFinal,
          precio_original: Number(producto.precio),
          descuento_pct: 0,
          cantidad: cantidadFinal,
        })
        if (itemErr) return NextResponse.json({ error: itemErr.message }, { status: 500 })

        // Recalcular subtotal/total desde order_items (fuente de verdad)
        const { data: allItems } = await sb.from('order_items').select('precio, cantidad').eq('order_id', order.id)
        const nuevoSubtotal = (allItems ?? []).reduce((s, i) => s + Number(i.precio) * Number(i.cantidad), 0)
        const nuevoTotal = nuevoSubtotal + Number(order.envio ?? 0)

        const { error: updErr } = await sb.from('orders').update({ subtotal: nuevoSubtotal, total: nuevoTotal }).eq('id', order.id)
        if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 })

        return NextResponse.json({
          ok: true, tipo: 'orden', numero_orden: order.numero_orden,
          total: nuevoTotal, cliente_telefono: order.cliente_telefono, cliente_nombre: order.cliente_nombre,
        })
      }

      // Caso 2: el link todavía está pendiente (el cliente aún no llenó el formulario)
      if (link_id) {
        const { data: link, error: linkErr } = await sb
          .from('venta_whatsapp_links')
          .select('id, items, envio, estado, token')
          .eq('id', link_id)
          .single()
        if (linkErr || !link) return NextResponse.json({ error: 'Link no encontrado' }, { status: 404 })
        if (link.estado !== 'pendiente') {
          return NextResponse.json({ error: 'Este link ya no está pendiente' }, { status: 409 })
        }

        const nuevoItem = {
          product_id: producto.id, nombre: producto.nombre,
          precio: precioFinal, precio_original: Number(producto.precio),
          cantidad: cantidadFinal,
        }
        const itemsActualizados = [...(link.items ?? []), nuevoItem]
        const nuevoSubtotal = itemsActualizados.reduce((s: number, i: any) => s + Number(i.precio) * Number(i.cantidad), 0)
        const nuevoTotal = nuevoSubtotal + Number(link.envio ?? 0)

        const { error: updErr } = await sb
          .from('venta_whatsapp_links')
          .update({ items: itemsActualizados, subtotal: nuevoSubtotal, total: nuevoTotal })
          .eq('id', link.id)
        if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 })

        return NextResponse.json({ ok: true, tipo: 'link', total: nuevoTotal, url: `${BASE}/venta/${link.token}` })
      }

      return NextResponse.json({ error: 'order_id o link_id requerido' }, { status: 400 })
    }

    // Quitar un producto de un link pendiente o de una orden ya creada.
    // Protecciones: no se puede tocar una orden pagada, y no se puede dejar
    // el pedido en cero productos (mínimo 1 siempre).
    if (accion === 'quitar_item') {
      const { item_id, item_index } = body

      if (order_id) {
        if (!item_id) return NextResponse.json({ error: 'item_id requerido' }, { status: 400 })

        const { data: order, error: orderErr } = await sb
          .from('orders').select('id, envio, pago_estado').eq('id', order_id).single()
        if (orderErr || !order) return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 })
        if (order.pago_estado === 'pagado') {
          return NextResponse.json({ error: 'Esta orden ya está pagada — no se puede modificar.' }, { status: 409 })
        }

        const { data: allItems } = await sb.from('order_items').select('id, precio, cantidad').eq('order_id', order_id)
        if ((allItems ?? []).length <= 1) {
          return NextResponse.json({ error: 'No puedes quitar el único producto del pedido. Cancela el pedido en su lugar.' }, { status: 400 })
        }

        const { error: delErr } = await sb.from('order_items').delete().eq('id', item_id).eq('order_id', order_id)
        if (delErr) return NextResponse.json({ error: delErr.message }, { status: 500 })

        const restantes = (allItems ?? []).filter(i => i.id !== item_id)
        const nuevoSubtotal = restantes.reduce((s, i) => s + Number(i.precio) * Number(i.cantidad), 0)
        const nuevoTotal = nuevoSubtotal + Number(order.envio ?? 0)

        const { error: updErr } = await sb.from('orders').update({ subtotal: nuevoSubtotal, total: nuevoTotal }).eq('id', order_id)
        if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 })

        return NextResponse.json({ ok: true, total: nuevoTotal })
      }

      if (link_id) {
        if (item_index == null) return NextResponse.json({ error: 'item_index requerido' }, { status: 400 })

        const { data: link, error: linkErr } = await sb
          .from('venta_whatsapp_links').select('id, items, envio, estado').eq('id', link_id).single()
        if (linkErr || !link) return NextResponse.json({ error: 'Link no encontrado' }, { status: 404 })
        if (link.estado !== 'pendiente') return NextResponse.json({ error: 'Este link ya no está pendiente' }, { status: 409 })

        const itemsActuales = link.items ?? []
        if (itemsActuales.length <= 1) {
          return NextResponse.json({ error: 'No puedes quitar el único producto del link. Cancela el link en su lugar.' }, { status: 400 })
        }

        const itemsNuevos = itemsActuales.filter((_: any, idx: number) => idx !== Number(item_index))
        const nuevoSubtotal = itemsNuevos.reduce((s: number, i: any) => s + Number(i.precio) * Number(i.cantidad), 0)
        const nuevoTotal = nuevoSubtotal + Number(link.envio ?? 0)

        const { error: updErr } = await sb
          .from('venta_whatsapp_links')
          .update({ items: itemsNuevos, subtotal: nuevoSubtotal, total: nuevoTotal })
          .eq('id', link_id)
        if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 })

        return NextResponse.json({ ok: true, total: nuevoTotal })
      }

      return NextResponse.json({ error: 'order_id o link_id requerido' }, { status: 400 })
    }

    return NextResponse.json({ error: 'Acción inválida' }, { status: 400 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
