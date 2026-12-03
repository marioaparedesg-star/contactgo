import { guardRequest } from '@/lib/api-guard'
import { requireAdmin } from '@/lib/admin-guard'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'
import { enviarNotificacionPedido } from '@/lib/email/order-notifications'

export const dynamic = 'force-dynamic'
function sbAdmin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}
function esc(v: unknown) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] ?? c))
}
function money(v: number) { return 'RD
export async function GET(req: NextRequest) {
  const auth = await requireAdmin()
  if (auth.ok === false) return auth.response
  const sb = sbAdmin()
  const q = (req.nextUrl.searchParams.get('q') ?? '').replace(/[,%()]/g, ' ').replace(/\s+/g, ' ').trim()
  const [{ data: customers, error: ce }, { data: products, error: pe }, { data: history, error: he }] = await Promise.all([
    sb.from('profiles').select('id,nombre,email,telefono,direccion,ciudad,direccion_completa,activo')
      .eq('role','customer')
      .or(q ? `nombre.ilike.%${q}%,email.ilike.%${q}%,telefono.ilike.%${q}%` : 'id.eq.00000000-0000-0000-0000-000000000000')
      .order('nombre').limit(1000),
    sb.from('products').select('id,nombre,marca,tipo,precio,variantes,activo')
      .eq('activo',true).order('nombre').limit(500),
    sb.from('orders').select('id,cliente_nombre,cliente_email,cliente_telefono,direccion_texto,ciudad,created_at')
      .is('user_id',null)
      .or(q ? `cliente_nombre.ilike.%${q}%,cliente_email.ilike.%${q}%,cliente_telefono.ilike.%${q}%` : 'id.eq.00000000-0000-0000-0000-000000000000')
      .order('created_at',{ascending:false}).limit(100)
  ])
  if (ce || pe || he) return NextResponse.json({error:'No se pudieron cargar clientes, historial o productos'},{status:500})
  const registered = (customers ?? []).map(c => ({...c,is_registered:true}))
  const seen = new Set(registered.flatMap(c => [c.email ? `e:${c.email.toLowerCase()}` : '', c.telefono ? `t:${c.telefono.replace(/\D/g,'')}` : ''].filter(Boolean)))
  const historical = (history ?? []).filter(o => {
    const keys = [o.cliente_email ? `e:${o.cliente_email.toLowerCase()}` : '', o.cliente_telefono ? `t:${o.cliente_telefono.replace(/\D/g,'')}` : ''].filter(Boolean)
    if (keys.some(k => seen.has(k))) return false
    keys.forEach(k => seen.add(k))
    return true
  }).map(o => ({
    id:`history:${o.id}`,source_order_id:o.id,is_registered:false,
    nombre:o.cliente_nombre,email:o.cliente_email,telefono:o.cliente_telefono,
    direccion:o.direccion_texto,direccion_completa:o.direccion_texto,ciudad:o.ciudad
  }))
  return NextResponse.json({customers:[...registered,...historical], products:products ?? []},{headers:{'Cache-Control':'no-store'}})
}

export async function POST(req: NextRequest) {
  const guardErr = guardRequest(req,{limitPerMin:20,requireOrigin:false})
  if (guardErr) return guardErr
  const auth = await requireAdmin()
  if (auth.ok === false) return auth.response
  try {
    const body = await req.json()
    const action = body.action
    const sb = sbAdmin()
    const customerId = String(body.customer_id ?? '')
    const sourceOrderId = String(body.source_order_id ?? '')
    const items = Array.isArray(body.items) ? body.items : []
    if ((!customerId && !sourceOrderId) || !items.length) return NextResponse.json({error:'Selecciona un cliente y agrega al menos un producto.'},{status:400})
    let customer:any = null
    if (customerId) {
      const {data,error} = await sb.from('profiles')
        .select('id,nombre,email,telefono,direccion,ciudad,direccion_completa').eq('id',customerId).eq('role','customer').single()
      if (error || !data) return NextResponse.json({error:'Cliente registrado no encontrado.'},{status:404})
      customer = data
    } else {
      const {data,error} = await sb.from('orders')
        .select('id,cliente_nombre,cliente_email,cliente_telefono,direccion_texto,ciudad')
        .eq('id',sourceOrderId).is('user_id',null).single()
      if (error || !data) return NextResponse.json({error:'Registro histórico del cliente no encontrado.'},{status:404})
      customer = {id:null,nombre:data.cliente_nombre,email:data.cliente_email,telefono:data.cliente_telefono,direccion:data.direccion_texto,direccion_completa:data.direccion_texto,ciudad:data.ciudad}
    }
    if (action !== 'whatsapp_quote' && !customer.email) return NextResponse.json({error:'El cliente no tiene correo registrado.'},{status:400})

    const ids = [...new Set(items.map((i:any)=>String(i.product_id ?? '')))].filter(Boolean)
    const {data:products,error:productErr} = await sb.from('products')
      .select('id,nombre,precio,tipo,activo').in('id',ids)
    if (productErr) throw productErr
    const productMap = new Map((products ?? []).map((p:any)=>[p.id,p]))
    const finalItems = items.map((i:any)=>{
      const p:any = productMap.get(String(i.product_id))
      if (!p || !p.activo) throw new Error('Uno de los productos ya no está disponible.')
      const qty = Math.max(1,Math.min(100,Math.floor(Number(i.cantidad)||1)))
      const price = Number(i.precio)
      if (!Number.isFinite(price) || price < 0 || price > 10000000) throw new Error('Precio inválido.')
      return {
        product_id:p.id,nombre:p.nombre,precio:price,precio_original:Number(p.precio||0),
        cantidad:qty,subtotal:price*qty,
        sph_od:i.sph_od===''?null:i.sph_od ?? null,sph_oi:i.sph_oi===''?null:i.sph_oi ?? null,
        cyl_od:i.cyl_od===''?null:i.cyl_od ?? null,cyl_oi:i.cyl_oi===''?null:i.cyl_oi ?? null,
        axis_od:i.axis_od===''?null:i.axis_od ?? null,axis_oi:i.axis_oi===''?null:i.axis_oi ?? null,
        add_od:i.add_od||null,add_oi:i.add_oi||null, ojo_mode:i.ojo_mode||'AMBOS',
        ojo:i.ojo_mode||'AMBOS',color:i.color||null,size:i.size||null,modalidad:i.modalidad||null
      }
    })
    const subtotal = finalItems.reduce((s:number,i:any)=>s+i.subtotal,0)
    const envio = Math.max(0,Number(body.envio)||0)
    const descuento = Math.max(0,Number(body.descuento)||0)
    const total = Math.max(0,subtotal+envio-descuento)
    const notes = String(body.notas ?? '').slice(0,1500)

    if (action === 'whatsapp_quote') {
      const quoteLines = [
        'CONTACTGO | COTIZACIÓN',
        '',
        `Cliente: ${customer.nombre || 'Cliente'}`,
        customer.telefono ? `WhatsApp: ${customer.telefono}` : '',
        '',
        'DETALLE:',
        ...finalItems.map((i:any) => {
          const details = [
            i.color ? `Color: ${i.color}` : '',
            i.modalidad ? `Modalidad: ${i.modalidad}` : '',
            i.sph_od || i.sph_oi ? `Esférico OD/OI: ${i.sph_od || '—'} / ${i.sph_oi || '—'}` : '',
            i.cyl_od || i.cyl_oi ? `Cilindro OD/OI: ${i.cyl_od || '—'} / ${i.cyl_oi || '—'}` : '',
            i.axis_od || i.axis_oi ? `Eje OD/OI: ${i.axis_od || '—'} / ${i.axis_oi || '—'}` : '',
            i.add_od || i.add_oi ? `Adición OD/OI: ${i.add_od || '—'} / ${i.add_oi || '—'}` : '',
          ].filter(Boolean)
          return `• ${i.nombre} × ${i.cantidad} — ${money(i.subtotal)}${details.length ? `\\n  ${details.join(' | ')}` : ''}`
        }),
        '',
        `Subtotal: ${money(subtotal)}`,
        `Envío: ${money(envio)}`,
        `Descuento: -${money(descuento)}`,
        `TOTAL: ${money(total)}`,
        '',
        notes ? `Notas: ${notes}` : '',
        'Precios y disponibilidad sujetos a confirmación al momento de realizar el pedido.',
        '',
        'ContactGo · contactgo.net',
      ].filter(Boolean)
      return NextResponse.json({ok:true,quote_text:quoteLines.join('\\n'),message:'Cotización lista para compartir por WhatsApp.'})
    }

    if (action === 'quote') {
      if (!process.env.RESEND_API_KEY) return NextResponse.json({error:'El servicio de correo no está configurado.'},{status:503})
      const rows = finalItems.map((i:any)=>`<tr><td style="padding:12px;border-bottom:1px solid #e5e7eb">${esc(i.nombre)} × ${i.cantidad}</td><td style="padding:12px;text-align:right;border-bottom:1px solid #e5e7eb">${money(i.subtotal)}</td></tr>`).join('')
      const html = `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#172033"><div style="background:#002455;padding:24px;color:white"><h1 style="margin:0">ContactGo</h1><p style="margin:6px 0 0">Cotización de productos</p></div><div style="padding:24px"><p>Hola ${esc(customer.nombre || 'cliente')},</p><p>Te compartimos la cotización solicitada. Los precios y disponibilidad están sujetos a confirmación al momento de crear el pedido.</p><table style="width:100%;border-collapse:collapse">${rows}<tr><td style="padding:10px">Subtotal</td><td style="text-align:right">${money(subtotal)}</td></tr><tr><td style="padding:10px">Envío</td><td style="text-align:right">${money(envio)}</td></tr><tr><td style="padding:10px">Descuento</td><td style="text-align:right">-${money(descuento)}</td></tr><tr><td style="padding:14px;font-weight:bold;border-top:2px solid #002455">Total cotizado</td><td style="text-align:right;font-weight:bold;border-top:2px solid #002455;color:#002455">${money(total)}</td></tr></table>${notes ? `<p><b>Notas:</b> ${esc(notes)}</p>` : ''}<p style="margin-top:28px">Para confirmar esta cotización, responde a este correo o contáctanos por WhatsApp.</p><p>ContactGo</p></div></div>`
      const resend = new Resend(process.env.RESEND_API_KEY)
      const {error} = await resend.emails.send({from:process.env.RESEND_FROM ?? 'ContactGo <notifications@contactgo.net>',to:customer.email,subject:'Tu cotización de ContactGo',html})
      if (error) return NextResponse.json({error:error.message},{status:502})
      return NextResponse.json({ok:true,message:`Cotización enviada a ${customer.email}`})
    }

    if (action !== 'create') return NextResponse.json({error:'Acción no válida.'},{status:400})
    let accountSetupUrl:string|null = null
    // Los clientes históricos de WhatsApp sin cuenta reciben un usuario ContactGo
    // y un enlace de un solo uso para establecer su contraseña. Nunca se altera
    // una contraseña ni se duplica una cuenta existente.
    if (!customer.id && sourceOrderId) {
      const email = String(customer.email).trim().toLowerCase()
      const {data:existingProfile,error:profileLookupError} = await sb.from('profiles')
        .select('id,role').ilike('email',email).maybeSingle()
      if (profileLookupError) throw new Error('No se pudo verificar el perfil del cliente.')
      if (existingProfile && existingProfile.role !== 'customer') {
        throw new Error('El correo pertenece a una cuenta que no es de cliente. No se modificó esa cuenta.')
      }
      if (existingProfile?.id) {
        customer.id = existingProfile.id
      } else {
        const {data:userList,error:userListError} = await sb.auth.admin.listUsers({page:1,perPage:1000})
        if (userListError) throw new Error('No se pudo verificar si el correo ya tiene una cuenta.')
        const existingAuth = userList.users.find((u:any)=>u.email?.toLowerCase()===email)
        if (existingAuth) {
          customer.id = existingAuth.id
          const {error:profileInsertError} = await sb.from('profiles').insert({
            id:existingAuth.id,nombre:customer.nombre,email,telefono:customer.telefono,
            direccion:customer.direccion,ciudad:customer.ciudad,role:'customer',activo:true
          })
          if (profileInsertError) throw new Error('La cuenta de acceso existe, pero no se pudo vincular su perfil de cliente.')
        } else {
          const {data:newAuth,error:newAuthError} = await sb.auth.admin.createUser({
            email,password:generarPasswordTemporal(),email_confirm:true,
            user_metadata:{nombre:customer.nombre,telefono:customer.telefono,origen:'venta_whatsapp',requiere_configurar_password:true}
          })
          if (newAuthError || !newAuth.user) throw new Error(newAuthError?.message ?? 'No se pudo crear la cuenta del cliente.')
          customer.id = newAuth.user.id
          const {error:profileInsertError} = await sb.from('profiles').insert({
            id:newAuth.user.id,nombre:customer.nombre,email,telefono:customer.telefono,
            direccion:customer.direccion,ciudad:customer.ciudad,role:'customer',activo:true
          })
          if (profileInsertError) {
            await sb.auth.admin.deleteUser(newAuth.user.id)
            throw new Error('No se pudo completar el perfil; no se dejó una cuenta incompleta.')
          }
          const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
          const {data:linkData,error:linkError} = await sb.auth.admin.generateLink({
            type:'recovery',email,
            options:{redirectTo:`${base}/auth/callback?next=/cuenta/reset-password`}
          })
          if (!linkError && linkData?.properties?.hashed_token) {
            accountSetupUrl = `${base}/auth/callback?token_hash=${encodeURIComponent(linkData.properties.hashed_token)}&type=recovery&next=/cuenta/reset-password`
          } else {
            console.error('[admin/crear-pedido] no se pudo generar enlace para contraseña:',linkError?.message)
          }
        }
      }
    }

    const orderNum = `CG-${Date.now().toString().slice(-8)}`
    const address = String(body.direccion ?? customer.direccion_completa ?? customer.direccion ?? '').trim()
    const city = String(body.ciudad ?? customer.ciudad ?? '').trim()
    const {data:order,error:orderErr} = await sb.from('orders').insert({
      user_id:customer.id,cliente_nombre:customer.nombre,cliente_email:customer.email,
      cliente_telefono:customer.telefono, direccion_texto:[address,city].filter(Boolean).join(', '),
      ciudad:city,estado:'recibido',subtotal,envio,descuento,total,
      metodo_pago:'tarjeta',pago_estado:'pendiente',numero_orden:orderNum,
      canal:'admin',notas_admin:notes ? `[Pedido manual] ${notes}` : '[Pedido manual]'
    }).select('id,numero_orden').single()
    if (orderErr || !order) throw orderErr ?? new Error('No se pudo crear el pedido.')
    // order_items.subtotal es GENERATED ALWAYS en Supabase; Postgres lo calcula desde precio * cantidad.
    // No enviar ese campo en el INSERT para evitar el error 428C9.
    const rows = finalItems.map((i:any)=>{
      const { subtotal: _subtotalCalculado, ...item } = i
      return { ...item, order_id: order.id }
    })
    const {error:itemErr} = await sb.from('order_items').insert(rows)
    if (itemErr) {
      await sb.from('orders').delete().eq('id',order.id)
      throw itemErr
    }
    const notification = await enviarNotificacionPedido(order.id,'nuevo_pedido',undefined,accountSetupUrl)
    return NextResponse.json({ok:true,order,notification,account_created:!!accountSetupUrl})
  } catch (error:any) {
    console.error('[admin/crear-pedido]',error?.message)
    return NextResponse.json({error:error?.message ?? 'No se pudo procesar la solicitud.'},{status:500})
  }
}
 + Number(v || 0).toLocaleString('es-DO') }

function generarPasswordTemporal(): string {
  const lower = 'abcdefghijklmnopqrstuvwxyz'
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const digits = '0123456789'
  const symbols = '!@#$%^&*()-_=+[]{}:,.?'
  const all = lower + upper + digits + symbols
  const randomIndex = (max: number) => crypto.getRandomValues(new Uint32Array(1))[0] % max
  const chars = [
    lower[randomIndex(lower.length)],
    upper[randomIndex(upper.length)],
    digits[randomIndex(digits.length)],
    symbols[randomIndex(symbols.length)],
    ...Array.from({ length: 28 }, () => all[randomIndex(all.length)]),
  ]
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join('')
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin()
  if (auth.ok === false) return auth.response
  const sb = sbAdmin()
  const q = (req.nextUrl.searchParams.get('q') ?? '').replace(/[,%()]/g, ' ').replace(/\s+/g, ' ').trim()
  const [{ data: customers, error: ce }, { data: products, error: pe }, { data: history, error: he }] = await Promise.all([
    sb.from('profiles').select('id,nombre,email,telefono,direccion,ciudad,direccion_completa,activo')
      .eq('role','customer')
      .or(q ? `nombre.ilike.%${q}%,email.ilike.%${q}%,telefono.ilike.%${q}%` : 'id.eq.00000000-0000-0000-0000-000000000000')
      .order('nombre').limit(1000),
    sb.from('products').select('id,nombre,marca,tipo,precio,variantes,activo')
      .eq('activo',true).order('nombre').limit(500),
    sb.from('orders').select('id,cliente_nombre,cliente_email,cliente_telefono,direccion_texto,ciudad,created_at')
      .is('user_id',null)
      .or(q ? `cliente_nombre.ilike.%${q}%,cliente_email.ilike.%${q}%,cliente_telefono.ilike.%${q}%` : 'id.eq.00000000-0000-0000-0000-000000000000')
      .order('created_at',{ascending:false}).limit(100)
  ])
  if (ce || pe || he) return NextResponse.json({error:'No se pudieron cargar clientes, historial o productos'},{status:500})
  const registered = (customers ?? []).map(c => ({...c,is_registered:true}))
  const seen = new Set(registered.flatMap(c => [c.email ? `e:${c.email.toLowerCase()}` : '', c.telefono ? `t:${c.telefono.replace(/\D/g,'')}` : ''].filter(Boolean)))
  const historical = (history ?? []).filter(o => {
    const keys = [o.cliente_email ? `e:${o.cliente_email.toLowerCase()}` : '', o.cliente_telefono ? `t:${o.cliente_telefono.replace(/\D/g,'')}` : ''].filter(Boolean)
    if (keys.some(k => seen.has(k))) return false
    keys.forEach(k => seen.add(k))
    return true
  }).map(o => ({
    id:`history:${o.id}`,source_order_id:o.id,is_registered:false,
    nombre:o.cliente_nombre,email:o.cliente_email,telefono:o.cliente_telefono,
    direccion:o.direccion_texto,direccion_completa:o.direccion_texto,ciudad:o.ciudad
  }))
  return NextResponse.json({customers:[...registered,...historical], products:products ?? []},{headers:{'Cache-Control':'no-store'}})
}

export async function POST(req: NextRequest) {
  const guardErr = guardRequest(req,{limitPerMin:20,requireOrigin:false})
  if (guardErr) return guardErr
  const auth = await requireAdmin()
  if (auth.ok === false) return auth.response
  try {
    const body = await req.json()
    const action = body.action
    const sb = sbAdmin()
    const customerId = String(body.customer_id ?? '')
    const sourceOrderId = String(body.source_order_id ?? '')
    const items = Array.isArray(body.items) ? body.items : []
    if ((!customerId && !sourceOrderId) || !items.length) return NextResponse.json({error:'Selecciona un cliente y agrega al menos un producto.'},{status:400})
    let customer:any = null
    if (customerId) {
      const {data,error} = await sb.from('profiles')
        .select('id,nombre,email,telefono,direccion,ciudad,direccion_completa').eq('id',customerId).eq('role','customer').single()
      if (error || !data) return NextResponse.json({error:'Cliente registrado no encontrado.'},{status:404})
      customer = data
    } else {
      const {data,error} = await sb.from('orders')
        .select('id,cliente_nombre,cliente_email,cliente_telefono,direccion_texto,ciudad')
        .eq('id',sourceOrderId).is('user_id',null).single()
      if (error || !data) return NextResponse.json({error:'Registro histórico del cliente no encontrado.'},{status:404})
      customer = {id:null,nombre:data.cliente_nombre,email:data.cliente_email,telefono:data.cliente_telefono,direccion:data.direccion_texto,direccion_completa:data.direccion_texto,ciudad:data.ciudad}
    }
    if (!customer.email) return NextResponse.json({error:'El cliente no tiene correo registrado.'},{status:400})

    const ids = [...new Set(items.map((i:any)=>String(i.product_id ?? '')))].filter(Boolean)
    const {data:products,error:productErr} = await sb.from('products')
      .select('id,nombre,precio,tipo,activo').in('id',ids)
    if (productErr) throw productErr
    const productMap = new Map((products ?? []).map((p:any)=>[p.id,p]))
    const finalItems = items.map((i:any)=>{
      const p:any = productMap.get(String(i.product_id))
      if (!p || !p.activo) throw new Error('Uno de los productos ya no está disponible.')
      const qty = Math.max(1,Math.min(100,Math.floor(Number(i.cantidad)||1)))
      const price = Number(i.precio)
      if (!Number.isFinite(price) || price < 0 || price > 10000000) throw new Error('Precio inválido.')
      return {
        product_id:p.id,nombre:p.nombre,precio:price,precio_original:Number(p.precio||0),
        cantidad:qty,subtotal:price*qty,
        sph_od:i.sph_od===''?null:i.sph_od ?? null,sph_oi:i.sph_oi===''?null:i.sph_oi ?? null,
        cyl_od:i.cyl_od===''?null:i.cyl_od ?? null,cyl_oi:i.cyl_oi===''?null:i.cyl_oi ?? null,
        axis_od:i.axis_od===''?null:i.axis_od ?? null,axis_oi:i.axis_oi===''?null:i.axis_oi ?? null,
        add_od:i.add_od||null,add_oi:i.add_oi||null, ojo_mode:i.ojo_mode||'AMBOS',
        ojo:i.ojo_mode||'AMBOS',color:i.color||null,size:i.size||null,modalidad:i.modalidad||null
      }
    })
    const subtotal = finalItems.reduce((s:number,i:any)=>s+i.subtotal,0)
    const envio = Math.max(0,Number(body.envio)||0)
    const descuento = Math.max(0,Number(body.descuento)||0)
    const total = Math.max(0,subtotal+envio-descuento)
    const notes = String(body.notas ?? '').slice(0,1500)

    if (action === 'quote') {
      if (!process.env.RESEND_API_KEY) return NextResponse.json({error:'El servicio de correo no está configurado.'},{status:503})
      const rows = finalItems.map((i:any)=>`<tr><td style="padding:12px;border-bottom:1px solid #e5e7eb">${esc(i.nombre)} × ${i.cantidad}</td><td style="padding:12px;text-align:right;border-bottom:1px solid #e5e7eb">${money(i.subtotal)}</td></tr>`).join('')
      const html = `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#172033"><div style="background:#002455;padding:24px;color:white"><h1 style="margin:0">ContactGo</h1><p style="margin:6px 0 0">Cotización de productos</p></div><div style="padding:24px"><p>Hola ${esc(customer.nombre || 'cliente')},</p><p>Te compartimos la cotización solicitada. Los precios y disponibilidad están sujetos a confirmación al momento de crear el pedido.</p><table style="width:100%;border-collapse:collapse">${rows}<tr><td style="padding:10px">Subtotal</td><td style="text-align:right">${money(subtotal)}</td></tr><tr><td style="padding:10px">Envío</td><td style="text-align:right">${money(envio)}</td></tr><tr><td style="padding:10px">Descuento</td><td style="text-align:right">-${money(descuento)}</td></tr><tr><td style="padding:14px;font-weight:bold;border-top:2px solid #002455">Total cotizado</td><td style="text-align:right;font-weight:bold;border-top:2px solid #002455;color:#002455">${money(total)}</td></tr></table>${notes ? `<p><b>Notas:</b> ${esc(notes)}</p>` : ''}<p style="margin-top:28px">Para confirmar esta cotización, responde a este correo o contáctanos por WhatsApp.</p><p>ContactGo</p></div></div>`
      const resend = new Resend(process.env.RESEND_API_KEY)
      const {error} = await resend.emails.send({from:process.env.RESEND_FROM ?? 'ContactGo <notifications@contactgo.net>',to:customer.email,subject:'Tu cotización de ContactGo',html})
      if (error) return NextResponse.json({error:error.message},{status:502})
      return NextResponse.json({ok:true,message:`Cotización enviada a ${customer.email}`})
    }

    if (action !== 'create') return NextResponse.json({error:'Acción no válida.'},{status:400})
    let accountSetupUrl:string|null = null
    // Los clientes históricos de WhatsApp sin cuenta reciben un usuario ContactGo
    // y un enlace de un solo uso para establecer su contraseña. Nunca se altera
    // una contraseña ni se duplica una cuenta existente.
    if (!customer.id && sourceOrderId) {
      const email = String(customer.email).trim().toLowerCase()
      const {data:existingProfile,error:profileLookupError} = await sb.from('profiles')
        .select('id,role').ilike('email',email).maybeSingle()
      if (profileLookupError) throw new Error('No se pudo verificar el perfil del cliente.')
      if (existingProfile && existingProfile.role !== 'customer') {
        throw new Error('El correo pertenece a una cuenta que no es de cliente. No se modificó esa cuenta.')
      }
      if (existingProfile?.id) {
        customer.id = existingProfile.id
      } else {
        const {data:userList,error:userListError} = await sb.auth.admin.listUsers({page:1,perPage:1000})
        if (userListError) throw new Error('No se pudo verificar si el correo ya tiene una cuenta.')
        const existingAuth = userList.users.find((u:any)=>u.email?.toLowerCase()===email)
        if (existingAuth) {
          customer.id = existingAuth.id
          const {error:profileInsertError} = await sb.from('profiles').insert({
            id:existingAuth.id,nombre:customer.nombre,email,telefono:customer.telefono,
            direccion:customer.direccion,ciudad:customer.ciudad,role:'customer',activo:true
          })
          if (profileInsertError) throw new Error('La cuenta de acceso existe, pero no se pudo vincular su perfil de cliente.')
        } else {
          const {data:newAuth,error:newAuthError} = await sb.auth.admin.createUser({
            email,password:crypto.randomUUID(),email_confirm:true,
            user_metadata:{nombre:customer.nombre,telefono:customer.telefono,origen:'venta_whatsapp',requiere_configurar_password:true}
          })
          if (newAuthError || !newAuth.user) throw new Error(newAuthError?.message ?? 'No se pudo crear la cuenta del cliente.')
          customer.id = newAuth.user.id
          const {error:profileInsertError} = await sb.from('profiles').insert({
            id:newAuth.user.id,nombre:customer.nombre,email,telefono:customer.telefono,
            direccion:customer.direccion,ciudad:customer.ciudad,role:'customer',activo:true
          })
          if (profileInsertError) {
            await sb.auth.admin.deleteUser(newAuth.user.id)
            throw new Error('No se pudo completar el perfil; no se dejó una cuenta incompleta.')
          }
          const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contactgo.net'
          const {data:linkData,error:linkError} = await sb.auth.admin.generateLink({
            type:'recovery',email,
            options:{redirectTo:`${base}/auth/callback?next=/cuenta/reset-password`}
          })
          if (!linkError && linkData?.properties?.hashed_token) {
            accountSetupUrl = `${base}/auth/callback?token_hash=${encodeURIComponent(linkData.properties.hashed_token)}&type=recovery&next=/cuenta/reset-password`
          } else {
            console.error('[admin/crear-pedido] no se pudo generar enlace para contraseña:',linkError?.message)
          }
        }
      }
    }

    const orderNum = `CG-${Date.now().toString().slice(-8)}`
    const address = String(body.direccion ?? customer.direccion_completa ?? customer.direccion ?? '').trim()
    const city = String(body.ciudad ?? customer.ciudad ?? '').trim()
    const {data:order,error:orderErr} = await sb.from('orders').insert({
      user_id:customer.id,cliente_nombre:customer.nombre,cliente_email:customer.email,
      cliente_telefono:customer.telefono, direccion_texto:[address,city].filter(Boolean).join(', '),
      ciudad:city,estado:'recibido',subtotal,envio,descuento,total,
      metodo_pago:'tarjeta',pago_estado:'pendiente',numero_orden:orderNum,
      canal:'admin',notas_admin:notes ? `[Pedido manual] ${notes}` : '[Pedido manual]'
    }).select('id,numero_orden').single()
    if (orderErr || !order) throw orderErr ?? new Error('No se pudo crear el pedido.')
    // order_items.subtotal es GENERATED ALWAYS en Supabase; Postgres lo calcula desde precio * cantidad.
    // No enviar ese campo en el INSERT para evitar el error 428C9.
    const rows = finalItems.map((i:any)=>{
      const { subtotal: _subtotalCalculado, ...item } = i
      return { ...item, order_id: order.id }
    })
    const {error:itemErr} = await sb.from('order_items').insert(rows)
    if (itemErr) {
      await sb.from('orders').delete().eq('id',order.id)
      throw itemErr
    }
    const notification = await enviarNotificacionPedido(order.id,'nuevo_pedido',undefined,accountSetupUrl)
    return NextResponse.json({ok:true,order,notification,account_created:!!accountSetupUrl})
  } catch (error:any) {
    console.error('[admin/crear-pedido]',error?.message)
    return NextResponse.json({error:error?.message ?? 'No se pudo procesar la solicitud.'},{status:500})
  }
}
