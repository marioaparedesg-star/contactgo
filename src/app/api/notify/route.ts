import { guardRequest } from '@/lib/api-guard'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { enviarNotificacionPedido } from '@/lib/email/order-notifications'

export async function POST(req: NextRequest) {
  // Endpoint de compatibilidad HTTP. El panel administrativo invoca el
  // servicio interno directamente y no pasa por una petición HTTP pública.
  const guardErr = guardRequest(req, { limitPerMin: 30, requireOrigin: false })
  if (guardErr) return guardErr

  try {
    const { order_id, evento = 'nuevo_pedido', nuevo_estado } = await req.json()
    if (!order_id) return NextResponse.json({ error: 'order_id requerido' }, { status: 400 })
    if (!['nuevo_pedido', 'estado_cambio', 'pago_aprobado'].includes(evento)) {
      return NextResponse.json({ error: 'Evento no permitido' }, { status: 400 })
    }

    const expectedSecret = process.env.CRON_SECRET
    const providedSecret = req.headers.get('x-internal-secret')
    const isInternal = Boolean(expectedSecret && providedSecret && providedSecret === expectedSecret)
    let authenticatedUserId: string | null = null

    if (!isInternal) {
      if (evento !== 'nuevo_pedido') {
        return NextResponse.json({ error: 'No autorizado para este evento' }, { status: 401 })
      }
      const authorization = req.headers.get('authorization') ?? ''
      const accessToken = authorization.match(/^Bearer\\s+(.+)$/i)?.[1]
      if (!accessToken) return NextResponse.json({ error: 'Sesión requerida' }, { status: 401 })
      const authClient = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { auth: { persistSession: false, autoRefreshToken: false } }
      )
      const { data: authData, error: authError } = await authClient.auth.getUser(accessToken)
      if (authError || !authData.user) return NextResponse.json({ error: 'Sesión inválida' }, { status: 401 })
      authenticatedUserId = authData.user.id
    }

    // Leer y autorizar el pedido antes de enviar correo o disparar automatizaciones.
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
    const { data: order, error: orderError } = await sb.from('orders')
      .select('id, user_id, pago_estado, es_prueba, estado, cliente_email, cliente_telefono')
      .eq('id', order_id).single()
    if (orderError) return NextResponse.json({ error: 'No se pudo validar el pedido' }, { status: 500 })
    if (!order) return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 })
    if (order.es_prueba === true || order.estado === 'cancelado') {
      return NextResponse.json({ error: 'No se notifican pedidos de prueba o cancelados' }, { status: 409 })
    }
    if (!isInternal && order.user_id !== authenticatedUserId) {
      return NextResponse.json({ error: 'No autorizado para este pedido' }, { status: 403 })
    }
    if (evento === 'nuevo_pedido' && order.pago_estado !== 'pagado') {
      return NextResponse.json({ error: 'El pedido aún no tiene el pago confirmado' }, { status: 409 })
    }

    const result = await enviarNotificacionPedido(order_id, evento, nuevo_estado)
    const nuevoEstadoSeguro = String(order.estado ?? 'recibido')
    const sbAdmin = sb

    // WhatsApp al cliente — cuando pedido cambia de estado (TODOS los estados)
    if (evento === 'estado_cambio' && nuevoEstadoSeguro && order.cliente_telefono) {
      const mapaEstadoWA: Record<string, string> = {
        recibido:      'estado_recibido',
        pago_aprobado: 'estado_pago_aprobado',
        confirmado:    'estado_confirmado',
        preparando:    'estado_preparando',
        fabricante:    'estado_fabricante',
        enviado:       'estado_enviado',
        transito:      'estado_transito',
        entregado:     'estado_entregado',
        cancelado:     'estado_cancelado',
      }
      const tipoWA = mapaEstadoWA[nuevoEstadoSeguro]
      if (tipoWA) {
        const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
        try {
          const r = await fetch(`${BASE}/api/wa/dispatch`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET ?? '' },
            body: JSON.stringify({ tipo: tipoWA, order_id }),
          })
          const responseText = await r.text()
          let d: any
          try { d = JSON.parse(responseText) } catch {
            d = { ok: false, error: `Respuesta no JSON (HTTP ${r.status}): ${responseText.slice(0, 180)}` }
          }
          console.log('[notify] WA estado:', nuevo_estado, d?.ok ? 'OK' : d)
        } catch (e) {
          console.error('[notify] WA error:', e)
        }
      }
    }

    // WhatsApp — nuevo pedido (confirmación de compra)
    // CRÍTICO: debe llevar await — en Vercel serverless, una fetch sin await
    // puede morir a medias cuando la función termina de responder, antes de
    // completar la llamada real a Meta. Esto causaba que el WhatsApp de
    // confirmación casi nunca llegara pese a que el email sí (el email sí
    // tenía await más abajo).
    if (evento === 'nuevo_pedido' && order.cliente_telefono) {
      const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
      try {
        const r = await fetch(`${BASE}/api/wa/dispatch`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET ?? '' },
          body: JSON.stringify({ tipo: 'pedido_pagado', order_id }),
        })
        const responseText = await r.text()
          let d: any
          try { d = JSON.parse(responseText) } catch {
            d = { ok: false, error: `Respuesta no JSON (HTTP ${r.status}): ${responseText.slice(0, 180)}` }
          }
        console.log('[notify] WA pedido_pagado:', d?.ok ? 'OK' : d)
      } catch (e) {
        console.error('[notify] WA error:', e)
      }
    }

    // Marcar lead de calculadora como convertido cuando su email/teléfono
    // coincide con un pedido nuevo. No bloqueante: si falla, no afecta el
    // resto del flujo de notificación.
    if (evento === 'nuevo_pedido') {
      try {
        if (order.cliente_email) {
          await sbAdmin.from('calculator_leads')
            .update({ convertido: true, order_id: order_id })
            .eq('email', order.cliente_email.toLowerCase().trim())
            .eq('convertido', false)
        }
        if (order.cliente_telefono) {
          await sbAdmin.from('calculator_leads')
            .update({ convertido: true, order_id: order_id })
            .eq('telefono', order.cliente_telefono)
            .eq('convertido', false)
        }
      } catch (e) {
        console.error('[notify] Error marcando lead como convertido:', e)
      }
    }

    // Record reorder reminders and automatic replenishment once for new orders.
    if (evento === 'nuevo_pedido') {
      try {
        await fetch(`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'}/api/recompra/registrar`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET ?? '' },
          body: JSON.stringify({ order_id }),
        })
      } catch (error) {
        console.error('[notify] recompra/registrar no bloqueante:', error)
      }

      try {
        await fetch(`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'}/api/suscripciones/auto-crear`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.CRON_SECRET ?? '' },
          body: JSON.stringify({ order_id }),
        })
      } catch (error) {
        console.error('[notify] suscripciones/auto-crear no bloqueante:', error)
      }

      // Match the originating calculator lead by email/phone, once.
      try {
        const phone = order.cliente_telefono ? String(order.cliente_telefono).replace(/\\D/g, '') : null
        let query = sbAdmin.from('calculator_leads').update({ convertido: true, order_id }).eq('convertido', false)
        if (order.cliente_email && phone) {
          query = query.or(`email.eq.${order.cliente_email},telefono.eq.${phone}`)
        } else if (order.cliente_email) {
          query = query.eq('email', order.cliente_email.toLowerCase().trim())
        } else if (phone) {
          query = query.eq('telefono', phone)
        } else {
          query = null as any
        }
        if (query) {
          const { error: conversionError } = await query
          if (conversionError) console.error('[notify] calculator_leads convertido error:', conversionError.message)
        }
      } catch (error) {
        console.error('[notify] calculator_leads convertido excepción:', error)
      }
    }


    const failed = result.email_cliente === 'error' || ('email_admin' in result && result.email_admin === 'error')
    return NextResponse.json({ ok: !failed, ...result }, { status: failed ? 502 : 200 })
  } catch (error: any) {
    console.error('[notify]', error)
    return NextResponse.json({ error: error?.message ?? 'Error de notificación' }, { status: 500 })
  }
}
