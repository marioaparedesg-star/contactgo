// ============================================================
// ContactGo — /api/venta-wa/[token]
// GET  → datos públicos del link (items, total, estado)
// POST → cliente completa sus datos → crea la orden pendiente de pago
// ============================================================
import { guardRequest } from '@/lib/api-guard'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { tieneNombreYApellido } from '@/lib/validation'

function getSb() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'

function generarPasswordTemporal(): string {
  const minusculas = 'abcdefghijklmnopqrstuvwxyz'
  const mayusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numeros = '0123456789'
  const simbolos = "!@#$%^&*()_+-=[]{};':\"|<>?,./`~"
  const todos = minusculas + mayusculas + numeros + simbolos
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  const password = [
    minusculas[bytes[0] % minusculas.length],
    mayusculas[bytes[1] % mayusculas.length],
    numeros[bytes[2] % numeros.length],
    simbolos[bytes[3] % simbolos.length],
    ...Array.from(bytes.slice(4), byte => todos[byte % todos.length]),
  ]

  // Mezclar para que los cuatro caracteres obligatorios no tengan posiciones fijas.
  for (let i = password.length - 1; i > 0; i--) {
    const random = crypto.getRandomValues(new Uint32Array(1))[0]
    const j = random % (i + 1)
    ;[password[i], password[j]] = [password[j], password[i]]
  }

  return password.join('')
}

async function getLinkValido(token: string) {
  const sb = getSb()
  const { data: link, error: queryError } = await sb
    .from('venta_whatsapp_links')
    .select('*')
    .eq('token', token)
    .maybeSingle()

  if (queryError) return { error: 'No se pudo validar el enlace', status: 500, link: null, sb }
  if (!link) return { error: 'Link no encontrado', status: 404, link: null, sb }
  if (link.estado === 'completado') return { error: 'completado', status: 409, link, sb }
  if (link.estado === 'procesando') return { error: 'procesando', status: 409, link, sb }
  if (link.estado === 'cancelado') return { error: 'Este link fue cancelado', status: 410, link: null, sb }
  if (link.expires_at && new Date(link.expires_at) < new Date()) {
    return { error: 'Este link ha expirado. Escríbenos por WhatsApp para generar uno nuevo.', status: 410, link: null, sb }
  }
  return { error: null, status: 200, link, sb }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params
  try {
    const { error, status, link } = await getLinkValido(token)
    if (error === 'procesando') {
      return NextResponse.json({ estado: 'procesando' }, { status: 200 })
    }
    if (error && error !== 'completado') {
      return NextResponse.json({ error }, { status })
    }
    if (error === 'completado') {
      return NextResponse.json({ estado: 'completado', numero_orden: null }, { status: 200 })
    }
    // Solo datos necesarios para la vista pública
    return NextResponse.json({
      estado: link.estado,
      items: (link.items ?? []).map((i: any) => ({
        nombre: i.nombre, precio: i.precio, cantidad: i.cantidad,
        sph: i.sph, cyl: i.cyl, axis: i.axis, add_power: i.add_power,
        sph_od: i.sph_od, sph_oi: i.sph_oi,
        cyl_od: i.cyl_od, cyl_oi: i.cyl_oi,
        axis_od: i.axis_od, axis_oi: i.axis_oi,
        add_od: i.add_od, add_oi: i.add_oi,
        ojo_mode: i.ojo_mode, modalidad: i.modalidad,
        color: i.color, size: i.size,
      })),
      subtotal: link.subtotal,
      envio: link.envio,
      total: link.total,
      expires_at: link.expires_at,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params
  let sb: any = null
  let claimedLinkId: string | null = null
  let originalLinkState: string | null = null
  let createdAuthUserId: string | null = null
  let createdOrderId: string | null = null

  try {
    const guardErr = guardRequest(req, { limitPerMin: 10, requireOrigin: true })
    if (guardErr) return guardErr

    const linkResult = await getLinkValido(token)
    if (linkResult.error) {
      return NextResponse.json(
        { error: linkResult.error === 'completado' ? 'Este pedido ya fue registrado.' : linkResult.error === 'procesando' ? 'Tu pedido se está registrando. Espera unos segundos.' : linkResult.error },
        { status: linkResult.status }
      )
    }
    const link = linkResult.link
    sb = linkResult.sb

    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Solicitud inválida' }, { status: 400 })

    const nombre = String(body.nombre ?? '').trim()
    const fnac = String(body.fecha_nacimiento ?? '').trim()
    const tel = String(body.telefono ?? '').replace(/\D/g, '')
    const email = String(body.email ?? '').trim().toLowerCase()
    const dir = String(body.direccion ?? '').trim()
    const ciudad = String(body.ciudad ?? '').trim()
    const disclaimerAcceptanceId = body.disclaimer_acceptance_id ? String(body.disclaimer_acceptance_id) : null
    const disclaimerVersion = body.disclaimer_version ? String(body.disclaimer_version) : null

    if (nombre.length < 3) return NextResponse.json({ error: 'Nombre inválido' }, { status: 400 })
    if (!tieneNombreYApellido(nombre)) return NextResponse.json({ error: 'Escribe nombre y apellido completos' }, { status: 400 })
    if (!fnac || isNaN(Date.parse(fnac))) return NextResponse.json({ error: 'Fecha de nacimiento inválida' }, { status: 400 })
    const edad = (Date.now() - Date.parse(fnac)) / (365.25 * 24 * 3600 * 1000)
    if (edad < 16 || edad > 110) return NextResponse.json({ error: 'Fecha de nacimiento fuera de rango' }, { status: 400 })
    if (tel.length < 10) return NextResponse.json({ error: 'Teléfono/WhatsApp inválido' }, { status: 400 })
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ error: 'Correo inválido' }, { status: 400 })
    if (dir.length < 8) return NextResponse.json({ error: 'Dirección demasiado corta' }, { status: 400 })
    if (ciudad.length < 3) return NextResponse.json({ error: 'Ciudad requerida' }, { status: 400 })
    if (!Array.isArray(link.items) || link.items.length === 0) {
      return NextResponse.json({ error: 'El enlace no contiene productos para registrar' }, { status: 400 })
    }

    // Claim optimista del enlace: dos envíos simultáneos no pueden crear dos pedidos.
    originalLinkState = String(link.estado)
    const { data: claim, error: claimError } = await sb
      .from('venta_whatsapp_links')
      .update({ estado: 'procesando' })
      .eq('id', link.id)
      .eq('estado', originalLinkState)
      .select('id')
      .maybeSingle()
    if (claimError) throw new Error('No se pudo reservar el enlace para registrar el pedido')
    if (!claim) {
      return NextResponse.json({ error: 'Este pedido ya se está registrando o fue completado.' }, { status: 409 })
    }
    claimedLinkId = link.id

    // Contra entrega está deshabilitado en este flujo: todos los pedidos quedan para pago con tarjeta.
    const metodoPago: 'tarjeta' = 'tarjeta'
    let userId: string | null = null
    let accountSetupUrl: string | null = null

    const { data: perfilExistente, error: perfilError } = await sb
      .from('profiles').select('id').eq('email', email).eq('role', 'customer').maybeSingle()
    if (perfilError) throw new Error('No se pudo verificar la cuenta del cliente')

    if (perfilExistente?.id) {
      userId = perfilExistente.id
      const { error: profileUpdateError } = await sb.from('profiles').update({
        nombre, telefono: tel, direccion: dir, ciudad, fecha_nacimiento: fnac,
        updated_at: new Date().toISOString(),
      }).eq('id', userId)
      if (profileUpdateError) throw new Error('No se pudo actualizar el perfil del cliente')
    } else {
      // Buscar cuentas Auth existentes con paginación para no crear duplicados después del primer millar.
      let authExisting: any = null
      for (let page = 1; page <= 10; page++) {
        const { data: usersData, error: usersError } = await sb.auth.admin.listUsers({ page, perPage: 1000 })
        if (usersError) throw new Error('No se pudo verificar la cuenta de acceso')
        authExisting = usersData.users.find((u: any) => u.email?.toLowerCase() === email) ?? null
        if (authExisting || usersData.users.length < 1000) break
      }

      if (authExisting) {
        userId = authExisting.id
        const { error: upsertError } = await sb.from('profiles').upsert({
          id: userId, nombre, email, telefono: tel, direccion: dir, ciudad,
          fecha_nacimiento: fnac, role: 'customer', activo: true,
        })
        if (upsertError) throw new Error('No se pudo vincular el perfil existente')
      } else {
        const passwordTemporal = generarPasswordTemporal()
        const { data: authUser, error: authErr } = await sb.auth.admin.createUser({
          email, password: passwordTemporal, email_confirm: true,
          user_metadata: { nombre, origen: 'venta_whatsapp', requiere_configurar_password: true },
        })
        if (authErr || !authUser.user) {
          console.error('[venta-wa] Supabase rechazó la creación de la cuenta:', authErr?.message ?? 'No se recibió el usuario creado')
          throw new Error('No se pudo crear la cuenta del cliente')
        }
        userId = authUser.user.id
        createdAuthUserId = userId
        const { error: profileInsertError } = await sb.from('profiles').upsert({
          id: userId, nombre, email, telefono: tel, direccion: dir, ciudad,
          fecha_nacimiento: fnac, role: 'customer', activo: true,
        })
        if (profileInsertError) throw new Error('No se pudo completar el perfil de la nueva cuenta')
      }
    }

    if (!userId) throw new Error('No se pudo asociar el pedido a una cuenta')

    // Generar el enlace de contraseña antes de crear el pedido; si falla, no queda una cuenta huérfana.
    const { data: userData, error: userLookupError } = await sb.auth.admin.getUserById(userId)
    if (userLookupError) throw new Error('No se pudo validar la cuenta creada')
    if (userData?.user?.user_metadata?.requiere_configurar_password === true) {
      const { data: recovery, error: recoveryError } = await sb.auth.admin.generateLink({
        type: 'recovery', email,
        options: { redirectTo: `${BASE}/auth/callback?next=/cuenta/reset-password` },
      })
      if (recoveryError || !recovery?.properties?.hashed_token) {
        console.error('[venta-wa] No se pudo generar enlace para configurar contraseña:', recoveryError?.message)
        throw new Error('No se pudo generar el enlace para establecer la contraseña. El pedido no fue creado; inténtalo nuevamente.')
      }
      accountSetupUrl = `${BASE}/auth/callback?token_hash=${encodeURIComponent(recovery.properties.hashed_token)}&type=recovery&next=/cuenta/reset-password`
    }

    // Crear orden con el estado operativo correcto; el pago sigue pendiente.
    const orderNum = `CG-${Date.now().toString().slice(-8)}`
    const { data: order, error: orderErr } = await sb
      .from('orders')
      .insert({
        user_id: userId,
        cliente_nombre: nombre,
        cliente_email: email,
        cliente_telefono: tel,
        cliente_fecha_nacimiento: fnac,
        direccion_texto: `${dir}, ${ciudad}`,
        ciudad,
        estado: 'recibido',
        subtotal: link.subtotal,
        envio: link.envio,
        descuento: 0,
        total: link.total,
        metodo_pago: metodoPago,
        pago_estado: 'pendiente',
        numero_orden: orderNum,
        canal: 'whatsapp',
        disclaimer_acceptance_id: disclaimerAcceptanceId,
        disclaimer_version: disclaimerVersion,
        notas_admin: link.notas ? `[Venta WhatsApp] ${link.notas}` : '[Venta WhatsApp]',
      })
      .select()
      .single()

    if (orderErr || !order) {
      console.error('[venta-wa] error creando orden:', orderErr?.message)
      throw new Error('Error al registrar el pedido')
    }
    createdOrderId = order.id

    const itemsRows = link.items.map((i: any) => ({
      order_id: order.id,
      product_id: i.product_id,
      nombre: i.nombre,
      precio: i.precio,
      precio_original: i.precio_original ?? i.precio,
      descuento_pct: 0,
      cantidad: i.cantidad,
      ojo_mode: i.ojo_mode ?? null,
      misma_receta: i.misma_receta ?? null,
      sph: i.sph ?? null, cyl: i.cyl ?? null, axis: i.axis ?? null,
      add_power: i.add_power ?? null,
      sph_od: i.sph_od ?? null, sph_oi: i.sph_oi ?? null,
      cyl_od: i.cyl_od ?? null, cyl_oi: i.cyl_oi ?? null,
      axis_od: i.axis_od ?? null, axis_oi: i.axis_oi ?? null,
      add_od: i.add_od ?? null, add_oi: i.add_oi ?? null,
      modalidad: i.modalidad ?? null,
      color: i.color ?? null,
      ojo: i.ojo_mode ?? null,
      size: i.size ?? null,
      suscripcion: null,
    }))
    const { error: itemsErr } = await sb.from('order_items').insert(itemsRows)
    if (itemsErr) {
      console.error('[venta-wa] order_items error:', itemsErr.message)
      throw new Error('No se pudieron registrar los productos del pedido')
    }

    const { data: completedLink, error: completeError } = await sb
      .from('venta_whatsapp_links')
      .update({ estado: 'completado', order_id: order.id, completado_at: new Date().toISOString() })
      .eq('id', link.id)
      .eq('estado', 'procesando')
      .select('id')
      .maybeSingle()
    if (completeError || !completedLink) throw new Error('No se pudo cerrar el enlace de venta')
    claimedLinkId = null

    let emailSent = false
    try {
      const { enviarNotificacionPedido } = await import('@/lib/email/order-notifications')
      const emailResult = await enviarNotificacionPedido(order.id, 'nuevo_pedido', undefined, accountSetupUrl)
      emailSent = emailResult.email_cliente === 'sent'
      if (!emailSent) console.error('[venta-wa] correo de pedido recibido no enviado:', emailResult)
    } catch (emailErr: any) {
      console.error('[venta-wa] error enviando confirmación:', emailErr?.message)
    }

    // Notificar al admin por WhatsApp (mejor esfuerzo, no bloquea).
    try {
      const { enviarWAManual, WHATSAPP_AUTOMATIONS_ENABLED } = await import('@/lib/whatsapp')
      if (!WHATSAPP_AUTOMATIONS_ENABLED) throw new Error('Automatizaciones de WhatsApp pausadas; notificación administrativa omitida')
      const ADMIN_PHONE = process.env.WHATSAPP_ADMIN_PHONE
      if (!ADMIN_PHONE) throw new Error('WHATSAPP_ADMIN_PHONE no configurado')
      const resumen = (link.items ?? []).map((i: any) => `• ${i.cantidad}x ${i.nombre}`).join('\n')
      await enviarWAManual(
        ADMIN_PHONE,
        { type: 'text', text: { body: `🛒 *Venta WhatsApp completada*\n\nPedido: *${orderNum}*\nCliente: ${nombre}\nTel: ${tel}\n\n${resumen}\n\nTotal: *RD${Number(link.total).toLocaleString('es-DO')}*\n\n🔗 Ya puedes enviarle el link de pago AZUL.` } }
      )
    } catch (waErr: any) {
      console.error('[venta-wa] WA admin notify error:', waErr?.message)
    }

    return NextResponse.json({
      ok: true,
      numero_orden: orderNum,
      email_sent: emailSent,
      account_setup_url: emailSent ? null : accountSetupUrl,
    })
  } catch (err: any) {
    console.error('[venta-wa/completar]', err?.message)
    let orderCleanupOk = true
    if (createdOrderId && sb) {
      const { error: itemsDeleteError } = await sb.from('order_items').delete().eq('order_id', createdOrderId)
      const { error: orderDeleteError } = await sb.from('orders').delete().eq('id', createdOrderId)
      if (itemsDeleteError || orderDeleteError) {
        orderCleanupOk = false
        console.error('[venta-wa] no se pudo limpiar el pedido fallido:', itemsDeleteError?.message ?? orderDeleteError?.message)
      }
    }
    if (createdAuthUserId && sb) {
      const { error: userDeleteError } = await sb.auth.admin.deleteUser(createdAuthUserId)
      if (userDeleteError) console.error('[venta-wa] no se pudo limpiar la cuenta fallida:', userDeleteError.message)
    }
    if (claimedLinkId && originalLinkState && sb && orderCleanupOk) {
      const { error: linkResetError } = await sb.from('venta_whatsapp_links')
        .update({ estado: originalLinkState, order_id: null, completado_at: null })
        .eq('id', claimedLinkId)
        .eq('estado', 'procesando')
      if (linkResetError) console.error('[venta-wa] no se pudo liberar el enlace:', linkResetError.message)
    }
    return NextResponse.json({ error: err?.message ?? 'No se pudo registrar el pedido.' }, { status: 500 })
  }
}
