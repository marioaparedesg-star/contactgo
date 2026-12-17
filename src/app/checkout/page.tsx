'use client'
import { descuentoPct, labelFrecuencia, labelDescuento, proxEnvio } from '@/lib/subscription-utils'
import { calcularEnvio } from '@/lib/shipping'
import { trackEcommerce, trackCheckoutReviewed, trackAzulRedirect, sendCAPI, generateEventId } from '@/lib/analytics'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import { useCartStore } from '@/lib/cart-store'
import { createClient } from '@/lib/supabase'
import EntregaBadge from '@/components/shop/EntregaBadge'
import DisclaimerMedico, { DisclaimerData, DISCLAIMER_VERSION } from '@/components/legal/DisclaimerMedico'
import toast from 'react-hot-toast'
import Image from 'next/image'
import { Shield, ShieldCheck, Truck, RotateCcw, Lock, ChevronRight, Tag, Check, MapPin, User, Phone, Mail, CreditCard } from 'lucide-react'

const schema = z.object({
  nombre:               z.string().min(2, 'Nombre requerido'),
  apellido:             z.string().optional().default(''),
  email:                z.string().email('Email inválido'),
  telefono:             z.string().min(10, 'Teléfono requerido').refine(
                            (v) => (v.match(/\d/g) ?? []).length >= 10,
                            'Ese no parece un número de teléfono válido — debe tener al menos 10 dígitos'
                          ),
  direccion:            z.string().min(5, 'Dirección requerida'),
  ciudad:               z.string().min(2, 'Ciudad requerida'),
  ciudadPersonalizada:  z.string().optional(),
})
type FormData = z.infer<typeof schema>

const CIUDADES = ['Santo Domingo','Santiago','La Romana','San Pedro de Macorís','Puerto Plata',
  'Punta Cana','San Cristóbal','La Vega','Bonao','Baní','Otra ciudad']

const PROVINCIA_POR_CIUDAD: Record<string, string> = {
  'Santo Domingo': 'Santo Domingo',
  'Santiago': 'Santiago',
  'La Romana': 'La Romana',
  'San Pedro de Macorís': 'San Pedro de Macorís',
  'Puerto Plata': 'Puerto Plata',
  'Punta Cana': 'La Altagracia',
  'San Cristóbal': 'San Cristóbal',
  'La Vega': 'La Vega',
  'Bonao': 'Monseñor Nouel',
  'Baní': 'Peravia',
}

const PROVINCIAS_RD = [
  'Azua','Baoruco','Barahona','Dajabón','Distrito Nacional','Duarte','Elías Piña',
  'El Seibo','Espaillat','Hato Mayor','Hermanas Mirabal','Independencia','La Altagracia',
  'La Romana','La Vega','María Trinidad Sánchez','Monseñor Nouel','Monte Cristi',
  'Monte Plata','Pedernales','Peravia','Puerto Plata','Samaná','San Cristóbal',
  'San José de Ocoa','San Juan','San Pedro de Macorís','Sánchez Ramírez',
  'Santiago','Santiago Rodríguez','Santo Domingo','Valverde',
]

// AZUL disponible solo cuando hay AUTH_KEY configurada
const AZUL_READY = Boolean(process.env.NEXT_PUBLIC_AZUL_READY)

export default function CheckoutPage() {
  useEffect(() => {
    // Trackear inicio de checkout
    try {
      const cartItems = useCartStore.getState().items
      if (cartItems && cartItems.length > 0) {
        const value = cartItems.reduce((s: number, i: any) => s + i.precio * (i.quantity ?? 1), 0)
        const checkoutEventId = generateEventId()
        trackEcommerce('begin_checkout', {
          items: cartItems.map((i: any) => ({ item_id: i.id, item_name: i.nombre, item_brand: i.marca ?? '', price: i.precio, quantity: i.quantity ?? 1 })),
          value
        }, checkoutEventId)
        // CAPI server-side — mismo eventId que el Pixel para deduplicación
        sendCAPI('InitiateCheckout', {
          value,
          currency: 'DOP',
          content_ids: cartItems.map((i: any) => i.id),
          num_items: cartItems.length,
        }, undefined, checkoutEventId)
      }
    } catch {}
  }, [])
  const router = useRouter()
  const { items, subtotal, total, clearCart, updateItem, removeByIndex, cuponCodigo, cuponDescuento, clearCupon } = useCartStore()
  const [loading, setLoading] = useState(false)
  // Cupón: pre-poblar desde el cart-store (el usuario lo aplicó en el carrito)
  const [cupon, setCupon] = useState(() => cuponCodigo ?? '')
  const [cuponAplicado, setCuponAplicado] = useState(() => !!cuponCodigo)
  const [descuento, setDescuento] = useState(() => cuponDescuento)
  const [cuponEnvioGratis, setCuponEnvioGratis] = useState(false)
  const [aceptaTerminos, setAceptaTerminos] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null)
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [disclaimerAceptado, setDisclaimerAceptado] = useState(false)
  const [disclaimerId, setDisclaimerId] = useState<string | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<'login'|'register'>('register')
  const [authEmail, setAuthEmail] = useState('')
  const [authPass, setAuthPass] = useState('')
  const [authFecha, setAuthFecha] = useState('')
  const [authNombre, setAuthNombre] = useState('')
  const [authApellido, setAuthApellido] = useState('')
  const [authTel, setAuthTel] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [authMsg, setAuthMsg] = useState('')
  const [step, setStep] = useState<1|2|3>(1)
  const [savedAddresses, setSavedAddresses] = useState<any[]>([])
  const [addressesLoaded, setAddressesLoaded] = useState(false)
  const [selectedAddrId, setSelectedAddrId] = useState<string|null>(null)
  const [showAddressEditor, setShowAddressEditor] = useState(false)
  const [savingAddress, setSavingAddress] = useState(false)
  const [addressDraft, setAddressDraft] = useState({ etiqueta: 'Casa', direccion: '', sector: '', complemento: '', ciudad: 'Santo Domingo', ciudadPersonalizada: '', provincia: 'Santo Domingo', referencias: '' })
  // El checkout público acepta únicamente pago con tarjeta vía AZUL.
  // Los cobros en efectivo siguen disponibles en el panel administrativo.

  const { register, handleSubmit, getValues, setValue, trigger, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const sub = subtotal()
  const ciudadActual = watch('ciudad')
  const ciudadEnvio = ciudadActual === 'Otra ciudad' ? watch('ciudadPersonalizada') : ciudadActual
  // Excepción temporal y estrictamente limitada al producto de prueba solicitado.
  // Solo elimina el envío cuando el carrito contiene exclusivamente ese producto.
  const esPedidoDePrueba = items.length > 0 && items.every((item: any) => item.product?.id === 'a1b1025e-cb68-4f33-8501-f44f4c2375f4')
  const envio = items.length > 0 ? (esPedidoDePrueba ? 0 : calcularEnvio(sub, ciudadEnvio, cuponEnvioGratis)) : 0
  const envioGratis = envio === 0
  const totalFinal = items.length > 0 ? Math.max(0, sub + envio - descuento) : 0

  useEffect(() => {
    if (items.length === 0) router.push('/cart')
    const sb = createClient()
    sb.auth.getUser().then(async ({ data: { user } }) => {
      setIsLoggedIn(!!user)
      if (!user) { router.replace('/cuenta?next=/cart'); return }
      if (user) {
        try {
          const sessionResult = await sb.auth.getSession()
          const token = sessionResult.data.session?.access_token
          if (token) {
            const rr = await fetch('/api/referrals', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' })
            const referral = await rr.json()
            if (referral.friend_coupon_code) {
              const cr = await fetch('/api/validate-coupon', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ codigo: referral.friend_coupon_code, subtotal: subtotal(), email: user.email || '' }) })
              const coupon = await cr.json()
              if (coupon.valido) { setCupon(referral.friend_coupon_code); setDescuento(Number(coupon.descuento) || 150); setCuponAplicado(true); setCuponEnvioGratis(false) }
            }
          }
        } catch (e) { console.error('[referrals] No se pudo aplicar descuento:', e) }
        sb.from('profiles').select('*').eq('id', user.id).single().then(({ data: p }) => {
          const nombreGuardado = p?.nombre || user.user_metadata?.full_name || user.user_metadata?.nombre ||
            [user.user_metadata?.first_name, user.user_metadata?.last_name].filter(Boolean).join(' ')
          if (nombreGuardado) {
            setValue('nombre', String(nombreGuardado).trim())
            setValue('apellido', '')
          }
          const emailGuardado = p?.email || user.email || ''
          const telefonoGuardado = p?.telefono || user.phone || user.user_metadata?.telefono || user.user_metadata?.phone || ''
          if (emailGuardado) setValue('email', emailGuardado)
          if (telefonoGuardado) setValue('telefono', telefonoGuardado)
        })
        sb.from('addresses').select('*').eq('user_id', user.id).order('principal', { ascending: false }).then(({ data: a, error }) => {
          if (!error && a && a.length > 0) {
            setSavedAddresses(a)
            const principal = a.find((x:any) => x.principal) ?? a[0]
            setSelectedAddrId(principal.id)
            setValue('direccion', principal.direccion)
            if (principal.ciudad) setValue('ciudad', principal.ciudad)
            // Clientes con dirección guardada pasan directamente al resumen/pago.
            setStep(3)
          } else {
            // Cliente registrado sin dirección: abre directamente el formulario del paso 2.
            setSelectedAddrId(null)
            setShowAddressEditor(true)
            setStep(2)
          }
          setAddressesLoaded(true)
        }).then(undefined, () => {
          setSelectedAddrId(null)
          setShowAddressEditor(true)
          setStep(2)
          setAddressesLoaded(true)
        })
      }
    })
  }, [items, router])

  const abrirEditorDireccion = (addr?: any) => {
    const ciudadGuardada = addr?.ciudad ?? getValues('ciudad') ?? 'Santo Domingo'
    const ciudad = CIUDADES.includes(ciudadGuardada) ? ciudadGuardada : 'Otra ciudad'
    setAddressDraft({
      etiqueta: addr?.etiqueta ?? 'Casa',
      direccion: addr?.direccion ?? getValues('direccion') ?? '',
      sector: '',
      complemento: '',
      ciudad,
      ciudadPersonalizada: ciudad === 'Otra ciudad' ? ciudadGuardada : '',
      provincia: PROVINCIA_POR_CIUDAD[ciudad] ?? addr?.provincia ?? '',
      referencias: addr?.referencias ?? '',
    })
    setShowAddressEditor(true)
  }

  const guardarDireccionCheckout = async () => {
    const ciudadFinal = addressDraft.ciudad === 'Otra ciudad' ? addressDraft.ciudadPersonalizada.trim() : addressDraft.ciudad.trim()
    if (addressDraft.direccion.trim().length < 5 || !ciudadFinal || (addressDraft.ciudad === 'Otra ciudad' && !ciudadFinal)) {
      toast.error('Completa la calle, número y ciudad de entrega')
      return
    }
    setSavingAddress(true)
    try {
      const sb = createClient()
      const { data: { user } } = await sb.auth.getUser()
      if (!user) throw new Error('Tu sesión expiró. Inicia sesión para guardar la dirección.')
      const direccionBase = [addressDraft.direccion.trim(), addressDraft.sector.trim() ? `Sector: ${addressDraft.sector.trim()}` : '', addressDraft.complemento.trim() ? `Edificio / apartamento: ${addressDraft.complemento.trim()}` : ''].filter(Boolean).join(' · ')
      const provinciaFinal = addressDraft.ciudad === 'Otra ciudad'
        ? addressDraft.provincia.trim()
        : (PROVINCIA_POR_CIUDAD[addressDraft.ciudad] ?? '')
      if (!provinciaFinal) {
        toast.error('Selecciona la provincia correspondiente a tu ciudad.')
        setSavingAddress(false)
        return
      }
      const referenciasFinal = addressDraft.referencias.trim() || null
      const direccionFormateada = [direccionBase, ciudadFinal, provinciaFinal ? `Provincia: ${provinciaFinal}` : '', referenciasFinal ? `Referencia para llegar: ${referenciasFinal}` : ''].filter(Boolean).join(' · ')
      const payload = {
        user_id: user.id,
        etiqueta: addressDraft.etiqueta,
        direccion: direccionBase,
        ciudad: ciudadFinal,
        provincia: provinciaFinal,
        direccion_formateada: direccionFormateada,
        referencias: referenciasFinal,
        telefono: getValues('telefono') || null,
      }
      let result: any
      if (selectedAddrId) {
        result = await sb.from('addresses').update(payload).eq('id', selectedAddrId).eq('user_id', user.id).select().single()
      } else {
        result = await sb.from('addresses').insert({ ...payload, principal: savedAddresses.length === 0 }).select().single()
      }
      if (result.error || !result.data) throw result.error ?? new Error('No se pudo guardar la dirección')
      const saved = result.data
      // Actualizar el estado local inmediatamente: si falla la sincronización del perfil,
      // el siguiente intento actualizará esta misma dirección en vez de crear un duplicado.
      setSavedAddresses(prev => selectedAddrId
        ? prev.map(a => a.id === saved.id ? saved : a)
        : [...prev, saved])
      setSelectedAddrId(saved.id)
      setValue('direccion', saved.direccion, { shouldValidate: true })
      setValue('ciudad', saved.ciudad, { shouldValidate: true })
      const { data: profile, error: profileError } = await sb.from('profiles').update({
        direccion: saved.direccion,
        ciudad: saved.ciudad,
        direccion_completa: saved.direccion_formateada,
      }).eq('id', user.id).select('id').maybeSingle()
      if (profileError || !profile) throw profileError ?? new Error('La dirección se guardó, pero no pudimos sincronizarla con tu perfil. Intenta guardar nuevamente.')
      setShowAddressEditor(false)
      toast.success('Dirección guardada en tu perfil y libreta de direcciones')
      if (!disclaimerAceptado) setShowDisclaimer(true)
      else {
        setStep(3)
        trackCheckoutReviewed(items.map((i: any) => ({ id: i.product.id, nombre: i.product.nombre, precio: Number(i.precio_final ?? i.product.precio) })), subtotal())
      }
    } catch (err: any) {
      toast.error(err?.message ?? 'No se pudo guardar la dirección')
    } finally {
      setSavingAddress(false)
    }
  }

  const aplicarCupon = async () => {
    const code = cupon.trim().toUpperCase()
    if (!code) return
    try {
      const email = getValues('email') ?? ''
      const res = await fetch('/api/validate-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo: code, subtotal: sub, email: email || undefined }),
      })
      const result = await res.json()
      if (!result.valido) {
        toast.error(result.mensaje ?? 'Cupón no válido')
        setCuponAplicado(false)
        setDescuento(0)
        setCuponEnvioGratis(false)
        return
      }
      setDescuento(result.descuento)
      setCuponAplicado(true)
      setCuponEnvioGratis(!!result.envio_gratis)
      toast.success(result.mensaje ?? 'Cupón aplicado ')
    } catch {
      toast.error('Error al validar cupón')
    }
  }

  const saveDisclaimer = async (dData: DisclaimerData, userId?: string) => {
    try {
      const r = await fetch('/api/disclaimer', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ user_id: userId||null, version: dData.version, tipo:'compra',
          user_agent: dData.user_agent, items_snapshot: dData.items_snapshot, accepted_at: dData.accepted_at }) })
      const res = await r.json()
      return res.disclaimer_id ?? null
    } catch { return null }
  }

  const handleDisclaimerAceptado = async (dData: DisclaimerData) => {
    const sb = createClient()
    const { data: { user } } = await sb.auth.getUser()
    const id = await saveDisclaimer(dData, user?.id)
    if (!id) {
      toast.error('No pudimos registrar tu aceptación. Inténtalo nuevamente antes de pagar.')
      return
    }
    setDisclaimerId(id)
    setDisclaimerAceptado(true)
    setShowDisclaimer(false)
    setStep(3)
    trackCheckoutReviewed(items.map((i: any) => ({ id: i.product.id, nombre: i.product.nombre, precio: Number(i.precio_final ?? i.product.precio) })), subtotal())
  }

  const createOrder = async (data: FormData) => {
    const itemSinColor = items.findIndex((item: any) =>
      item.product?.tipo === 'color' && !String(item.color ?? '').trim()
    )
    if (itemSinColor >= 0) {
      const item = items[itemSinColor]
      removeByIndex(itemSinColor)
      toast.error('Debes seleccionar el color del lente antes de continuar. Vuelve a elegirlo.')
      router.push(`/producto/${item.product.slug || item.product.id}`)
      return
    }

    const nombreCompleto = data.nombre.trim()
    // Los pedidos del checkout web se procesan exclusivamente con tarjeta.
    const metodoPagoReal = 'tarjeta' as const

    setLoading(true)
    const sb = createClient()
    const { data: { user } } = await sb.auth.getUser()
    if (!user) {
      setLoading(false)
      toast.error('Tu sesión expiró. Inicia sesión para continuar con el pago.')
      router.replace('/cuenta?next=/cart')
      return
    }

    // ─── Revalidar inventario justo antes de crear el pedido ───────────────
    // El carrito puede haber quedado abierto mientras el inventario cambió.
    // Nunca crear una orden/pago con un producto pausado o una variante agotada.
    try {
      const productIds = [...new Set(items.map((item: any) => String(item.product?.id ?? '')).filter(Boolean))]
      const { data: liveProducts, error: productsError } = await sb
        .from('products')
        .select('id, nombre, tipo, stock, activo, archivado')
        .in('id', productIds)

      if (productsError) throw productsError
      const productById = new Map((liveProducts ?? []).map((p: any) => [String(p.id), p]))
      const availabilityErrors: string[] = []

      const normalizeAddValue = (value: any) => {
        const raw = String(value ?? '').trim()
        if (!raw) return null
        if (/^[+-]?\d/.test(raw)) return raw
        const match = raw.match(/^([A-Za-z]+)/)
        return match ? match[1].toUpperCase() : raw
      }

      const maps = new Map<string, any[]>()
      for (const productId of productIds) {
        const { data: stockMap, error: stockError } = await sb.rpc('get_stock_map', { p_product_id: productId })
        if (stockError) throw stockError
        maps.set(productId, Array.isArray(stockMap) ? stockMap : [])
      }

      for (const item of items as any[]) {
        const productId = String(item.product?.id ?? '')
        const live = productById.get(productId)
        if (!live || live.activo !== true || live.archivado === true || Number(live.stock ?? 0) <= 0) {
          availabilityErrors.push(item.product?.nombre ?? 'Un producto')
          continue
        }

        // Tóricos y multifocales se fabrican bajo pedido (plazo publicado);
        // su disponibilidad general se controla con products.stock.
        // Esféricos y color sí requieren coincidencia exacta en inventario físico.
        if (!['esferico', 'color'].includes(String(live.tipo))) continue

        const stockMap = maps.get(productId) ?? []
        const variants = item.ojo_mode === 'AMBOS' && item.misma_receta === false
          ? [
              { sph: item.sph_od, cyl: item.cyl_od, axis: item.axis_od, add: item.add_power },
              { sph: item.sph_oi, cyl: item.cyl_oi, axis: item.axis_oi, add: item.add_power },
            ]
          : [{ sph: item.sph, cyl: item.cyl, axis: item.axis, add: item.add_power }]

        const allVariantsAvailable = variants.every((variant: any) => {
          if (variant.sph == null || variant.sph === '') return false
          return stockMap.some((v: any) =>
            Math.abs(Number(v.sph) - Number(variant.sph)) < 0.001 &&
            (variant.cyl == null ? v.cyl == null : v.cyl != null && Math.abs(Number(v.cyl) - Number(variant.cyl)) < 0.001) &&
            (variant.axis == null ? v.axis == null : v.axis != null && Number(v.axis) === Number(variant.axis)) &&
            (normalizeAddValue(variant.add) == null ? v.add_power == null : normalizeAddValue(v.add_power) === normalizeAddValue(variant.add)) &&
            (live.tipo !== 'color' || (String(item.color ?? '').trim() !== '' && String(v.color ?? '').trim() === String(item.color).trim())) &&
            Number(v.stock ?? 0) > 0
          )
        })

        if (!allVariantsAvailable) availabilityErrors.push(item.product?.nombre ?? 'Un producto')
      }

      if (availabilityErrors.length) {
        const uniqueNames = [...new Set(availabilityErrors)]
        toast.error('No podemos procesar el pedido: ' + uniqueNames.join(', ') + ' ya no tiene disponibilidad para la selección realizada. Actualiza tu carrito.')
        setLoading(false)
        router.push('/cart')
        return
      }
    } catch (inventoryError: any) {
      console.error('[checkout] No se pudo revalidar inventario:', inventoryError)
      toast.error('No pudimos confirmar el inventario en este momento. No se creó ningún pedido ni se inició el pago. Inténtalo nuevamente.')
      setLoading(false)
      return
    }

    // ─── Crear orden y preparar el pago con AZUL. ──
    {
      // Leer cookies _fbp / _fbc del navegador para pasarlos al CAPI server-side (Purchase)
      const getCookie = (name: string): string | null => {
        if (typeof document === 'undefined') return null
        const m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/[.$?*|{}()[\]\\/+^]/g, '\\$&') + '=([^;]*)'))
        return m ? decodeURIComponent(m[1]) : null
      }
      const fbp = getCookie('_fbp')
      const fbc = getCookie('_fbc')

      // 1. Crear la orden en Supabase primero (necesitamos el ID para la URL de retorno)
      const orderNum = `CG-${Date.now().toString().slice(-8)}`
      const direccionSeleccionada = savedAddresses.find(a => a.id === selectedAddrId)
      const direccionPedido = direccionSeleccionada?.direccion_formateada || [data.direccion, data.ciudad, direccionSeleccionada?.provincia, direccionSeleccionada?.referencias ? `Referencia para llegar: ${direccionSeleccionada.referencias}` : ''].filter(Boolean).join(' · ')
      const { data: order, error } = await sb.from('orders').insert({
        user_id: user?.id ?? null,
        cliente_nombre: nombreCompleto, cliente_email: data.email, cliente_telefono: data.telefono,
        direccion_texto: direccionPedido,
        estado: 'pendiente', subtotal: sub, envio, total: totalFinal,
        ciudad: data.ciudad === 'Otra ciudad' ? data.ciudadPersonalizada : data.ciudad,
        descuento, metodo_pago: metodoPagoReal, pago_estado: 'pendiente',
        numero_orden: orderNum,
        cupon_aplicado: cuponAplicado && cupon.trim() ? cupon.trim().toUpperCase() : null,
        cupon_descuento: cuponAplicado && descuento > 0 ? descuento : null,
        disclaimer_acceptance_id: disclaimerId || null, disclaimer_version: DISCLAIMER_VERSION,
        // Cookies de atribución Meta — para deduplicación CAPI server-side
        ...(fbp ? { fbp } : {}),
        ...(fbc ? { fbc } : {}),
      }).select().single()

      if (error || !order) {
        toast.error('Error al procesar pedido: ' + (error?.message ?? 'Sin respuesta'))
        setLoading(false)
        return
      }
      // Guardar identidad del cliente para enriquecer eventos futuros (Contact / WhatsApp)
      // Meta usa estos hasheados server-side para mejorar Event Match Quality
      try {
        if (data.email) localStorage.setItem('cg_last_email', data.email)
        if (data.telefono) localStorage.setItem('cg_last_phone', data.telefono)
      } catch { /* private browsing */ }
      // No marcar el carrito como recuperado aquí: esta orden aún está pendiente.
      // El cron solo lo cierra cuando encuentra pago_estado='pagado'.

      // 2. Guardar items — crítico: verificar que se guardan
      const itemsRes = await fetch('/api/orders/items', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ order_id: order.id, items: items.map(i => ({
          order_id:        order.id,
          product_id:      i.product.id,
          nombre:          i.product.nombre,
          precio:          Number((i as any).precio_final  ?? i.product.precio),
          precio_original: Number((i as any).precio_original ?? i.product.precio),
          descuento_pct:   descuentoPct((i as any).suscripcion ?? null),
          cantidad:        i.cantidad,
          // ── Receta unificada (nuevo modelo) ──────────────────────
          ojo_mode:      (i as any).ojo_mode   ?? null,
          misma_receta:  (i as any).misma_receta ?? null,
          sph:     i.sph     != null ? Number(i.sph)  : null,
          cyl:     i.cyl     != null ? Number(i.cyl)  : null,
          axis:    (i as any).axis   != null ? Number((i as any).axis) : null,
          add_power: i.add_power ?? null,
          sph_od:  (i as any).sph_od  != null ? Number((i as any).sph_od)  : null,
          sph_oi:  (i as any).sph_oi  != null ? Number((i as any).sph_oi)  : null,
          cyl_od:  (i as any).cyl_od  != null ? Number((i as any).cyl_od)  : null,
          cyl_oi:  (i as any).cyl_oi  != null ? Number((i as any).cyl_oi)  : null,
          axis_od: (i as any).axis_od != null ? Number((i as any).axis_od) : null,
          axis_oi: (i as any).axis_oi != null ? Number((i as any).axis_oi) : null,
          // ── Otros ────────────────────────────────────────────────
          color:   (i as any).color  ?? null,
          ojo:     (i as any).ojo_mode ?? (i as any).ojo ?? null, // legacy compat
          size:    (i as any).size   ?? null,
          suscripcion: (i as any).suscripcion ?? null,
        })) }) })
      if (!itemsRes.ok) {
        const itemsErr = await itemsRes.text().catch(() => 'unknown')
        console.error('[checkout] order_items FAILED:', itemsErr)
        toast.error('No pudimos guardar los productos de tu pedido. No se realizará ningún cobro. Intenta nuevamente.')
        setLoading(false)
        return
      }

      // 2b. Crear registro de suscripción si algún item tiene frecuencia
      const itemsConSubs = items.filter(i => (i as any).suscripcion)
      if (itemsConSubs.length > 0 && user?.id) {
        // Agrupa por frecuencia (puede haber ítems con distintas frecuencias)
        const frecuenciasPorItem = itemsConSubs.map(i => ({
          frecuencia:  (i as any).suscripcion as string,
          items_snap:  [{
            product_id: i.product.id,
            nombre:     i.product.nombre,
            cantidad:   i.cantidad,
            precio:     Number((i as any).precio_final ?? i.product.precio),
            size:       (i as any).size ?? null,
            ojo:        (i as any).ojo  ?? null,
            sph:        i.sph ?? null,
            cyl:        i.cyl ?? null,
          }],
          descuento_pct: descuentoPct((i as any).suscripcion),
        }))

        // Agrupar por frecuencia para crear un sub por frecuencia
        const byFreq: Record<string, typeof frecuenciasPorItem[0]> = {}
        frecuenciasPorItem.forEach(x => {
          if (!byFreq[x.frecuencia]) byFreq[x.frecuencia] = { ...x, items_snap: [] }
          byFreq[x.frecuencia].items_snap.push(...x.items_snap)
        })

        for (const [frecuencia, grp] of Object.entries(byFreq)) {
          const proximo = proxEnvio(frecuencia)
          await sb.from('subscriptions').insert({
            user_id:           user.id,
            cliente_nombre:    nombreCompleto,
            cliente_email:     data.email,
            cliente_telefono:  data.telefono,
            direccion_texto:   direccionPedido,
            items:             grp.items_snap,
            frecuencia,
            descuento_pct:     grp.descuento_pct,
            proximo_envio:     proximo.toISOString().split('T')[0],
            activa:            false,   // se activa cuando el pago es confirmado
            order_id_origen:   order.id,
          })
        }
      }

      // 3. Preparar AZUL con el order.id real — el hash se calcula con la URL final correcta
      // Usamos orderNum (numero_orden) porque AZUL devuelve OrderNumber en el retorno
      const approvedUrl = `${window.location.origin}/api/azul/retorno?resultado=aprobado`
      const preRes = await fetch('/api/azul/preparar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          order_number: orderNum, 
          // total omitido — el backend lo obtiene de Supabase por seguridad
          approved_url: approvedUrl
        })
      })
      if (!preRes.ok) {
        toast.error('Pago con tarjeta temporalmente no disponible. Por favor contáctanos por WhatsApp.')
        setLoading(false)
        return
      }
      const { url, fields } = await preRes.json()

      // 4. Enviar al portal AZUL con hash correcto (NO modificar fields)
      const form = document.createElement('form')
      form.method = 'POST'
      form.action = url
      Object.entries(fields as Record<string,string>).forEach(([k,v]) => {
        const input = document.createElement('input')
        input.type = 'hidden'; input.name = k; input.value = v
        form.appendChild(input)
      })
      document.body.appendChild(form)
      trackAzulRedirect(orderNum, totalFinal)
      // CAPI server-side antes del redirect — captura el evento aunque el Pixel esté bloqueado
      sendCAPI('InitiateCheckout', {
        value: totalFinal,
        currency: 'DOP',
        content_ids: items.map(i => i.product?.id ?? ''),
        num_items: items.length,
        order_id: orderNum,
      })
      form.submit()
      return
    }

  }

  const handleAuth = async () => {
    if (authMode === 'register' && (authNombre.trim().length < 2 || authApellido.trim().length < 2)) {
      setAuthMsg('Escribe tu nombre y apellido')
      return
    }
    setAuthLoading(true); setAuthMsg('')
    const sb = createClient()
    if (authMode === 'register') {
      const nombreCompletoAuth = `${authNombre.trim()} ${authApellido.trim()}`
      const { data: signUp, error } = await sb.auth.signUp({ email: authEmail, password: authPass, options: { data: { nombre: nombreCompletoAuth, phone: authTel, fecha_nacimiento: authFecha, referral_code: (() => { try { return localStorage.getItem('cg_referral_code') || '' } catch { return '' } })() } } })
      if (error) { setAuthMsg(error.message); setAuthLoading(false); return }
      fetch('/api/auth/welcome', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: authEmail, nombre: nombreCompletoAuth, telefono: authTel, user_id: signUp?.user?.id }),
      }).catch(() => {})
      const { data: { user } } = await sb.auth.getUser()
      if (user) {
        await sb.from('profiles').upsert({ id: user.id, nombre: nombreCompletoAuth, email: authEmail, telefono: authTel, role: 'customer' })
        setValue('nombre', authNombre.trim()); setValue('apellido', authApellido.trim()); setValue('email', authEmail); if (authTel) setValue('telefono', authTel)
      }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email: authEmail, password: authPass })
      if (error) { setAuthMsg('Email o contraseña incorrectos'); setAuthLoading(false); return }
      const { data: { user } } = await sb.auth.getUser()
      if (user) {
        const { data: p } = await sb.from('profiles').select('*').eq('id', user.id).single()
        const nombreGuardado = p?.nombre || user.user_metadata?.full_name || user.user_metadata?.nombre
        if (nombreGuardado) { setValue('nombre', String(nombreGuardado).trim()); setValue('apellido', '') }
        if (p?.email || user.email) setValue('email', p?.email || user.email || '')
        const telefonoGuardado = p?.telefono || user.phone || user.user_metadata?.telefono || user.user_metadata?.phone
        if (telefonoGuardado) setValue('telefono', telefonoGuardado)
        const { data: a } = await sb.from('addresses').select('*').eq('user_id', user.id).order('principal', { ascending: false })
        if (a && a.length > 0) {
          setSavedAddresses(a)
          const principal = a.find((x:any) => x.principal) ?? a[0]
          setSelectedAddrId(principal.id)
          setValue('direccion', principal.direccion)
          if (principal.ciudad) setValue('ciudad', principal.ciudad)
        }
      }
    }
    setIsLoggedIn(true); setShowAuthModal(false); setAuthLoading(false)
    setStep(2)
  }

  const nextStep = async () => {
    if (step === 1) {
      const ok = await trigger(['nombre','apellido','email','telefono'])
      if (!ok) return
      if (!addressesLoaded) { toast('Estamos cargando tus direcciones…'); return }
      try {
        const sb2 = createClient()
        const vals = getValues()
        const nombreCompletoVals = vals.nombre && vals.apellido ? `${vals.nombre.trim()} ${vals.apellido.trim()}` : (vals.nombre ?? null)
        // El seguimiento de carrito se realiza por el endpoint server-side
        // /api/carrito/track; no escribir abandoned_carts desde el navegador
        // porque su RLS reserva esa tabla para operaciones administrativas.
        // Track para cron de WhatsApp (tabla dedicada)
        if (vals.telefono && items.length > 0) {
          fetch('/api/carrito/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              telefono: vals.telefono,
              nombre: nombreCompletoVals,
              email: vals.email ?? null,
              items: items.map(i => ({
                id: i.product.id, nombre: i.product.nombre,
                cantidad: i.cantidad,
                precio: Number((i as any).precio_final ?? i.product.precio),
              })),
              total: totalFinal,
            }),
          }).catch(() => {})
        }
        // Guardar perfil para pre-llenar próxima compra
        const { data: { user: u } } = await sb2.auth.getUser()
        if (u && nombreCompletoVals && vals.email) {
          sb2.from('profiles').upsert({ id: u.id, nombre: nombreCompletoVals, email: vals.email, telefono: vals.telefono ?? null }, { onConflict: 'id' }).then(() => {})
        }
      } catch { /* no bloquear flujo si falla */ }
      setStep(2)
      if (savedAddresses.length === 0) abrirEditorDireccion()
    } else if (step === 2) {
      const ok = await trigger(['direccion','ciudad'])
      if (!ok) return
      if (!selectedAddrId || !savedAddresses.some(a => a.id === selectedAddrId)) {
        setShowAddressEditor(true)
        toast.error('Guarda tu dirección de entrega para continuar')
        return
      }
      const sb2 = createClient()
      const { data: { user: u } } = await sb2.auth.getUser()
      const selected = savedAddresses.find(a => a.id === selectedAddrId)
      if (u && selected) {
        const direccionFormateada = selected.direccion_formateada || [selected.direccion, selected.ciudad, selected.provincia, selected.referencias ? `Referencia para llegar: ${selected.referencias}` : ''].filter(Boolean).join(' · ')
        const { error: profileError } = await sb2.from('profiles').update({
          direccion: selected.direccion,
          ciudad: selected.ciudad,
          direccion_completa: direccionFormateada,
        }).eq('id', u.id)
        if (profileError) { toast.error('No pudimos actualizar tu dirección en el perfil. Inténtalo nuevamente.'); return }
      }
      if (!disclaimerAceptado) { setShowDisclaimer(true); return }
      setStep(3)
      trackCheckoutReviewed(items.map((i: any) => ({ id: i.product.id, nombre: i.product.nombre, precio: Number(i.precio_final ?? i.product.precio) })), subtotal())
    }
  }

  const steps = [
    { n: 1 as const, label: 'Información' },
    { n: 2 as const, label: 'Entrega' },
    { n: 3 as const, label: 'Confirmar' },
  ]

  return (
    <>
      <Navbar />
      {typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('reintento') && (
        <div className="bg-[#F7F9FC] border-b border-[#D8E1EE] px-4 py-3">
          <p className="text-center text-sm text-[#002455] font-semibold">
             Tu pago anterior fue declinado. Verifica tu tarjeta e intenta de nuevo.
          </p>
        </div>
      )}
      {showDisclaimer && (
        <DisclaimerMedico showModal items={items} onAceptar={handleDisclaimerAceptado} onCancelar={() => setShowDisclaimer(false)} />
      )}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm md:max-w-md shadow-2xl p-6">
            <h2 className="font-bold text-gray-900 text-lg mb-1">Necesitas una cuenta</h2>
            <p className="text-sm text-gray-500 mb-5">Para rastrear tu pedido y guardar tu historial</p>
            <div className="flex bg-gray-100 rounded-xl p-1 mb-5">
              {(['register','login'] as const).map(m => (
                <button key={m} onClick={() => setAuthMode(m)} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${authMode===m ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>
                  {m === 'register' ? 'Crear cuenta' : 'Iniciar sesión'}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {authMode === 'register' && <>
                <div className="flex gap-2">
                  <input placeholder="Nombre" value={authNombre} onChange={e => setAuthNombre(e.target.value)} className="input w-1/2" required />
                  <input placeholder="Apellido" value={authApellido} onChange={e => setAuthApellido(e.target.value)} className="input w-1/2" required />
                </div>
                <input placeholder="Teléfono (ej: 829-000-0000)" value={authTel} onChange={e => setAuthTel(e.target.value)} className="input w-full" type="tel" required />
                <div>
                  <label className="text-xs font-bold text-gray-600 block mb-1">Fecha de nacimiento</label>
                  <input type="date" value={authFecha} onChange={e => setAuthFecha(e.target.value)}
                    max={new Date(Date.now()-18*365.25*24*60*60*1000).toISOString().split('T')[0]}
                    className="input w-full" required style={{fontSize:'16px'}} />
                  <p className="text-[10px] text-gray-400 mt-0.5">Solo mayores de 18 años</p>
                </div>
              </>}
              <input type="email" autoComplete="email" placeholder="Email" value={authEmail} onChange={e => setAuthEmail(e.target.value)} className="input w-full" />
              <input type="password" autoComplete="current-password" placeholder="Contraseña" value={authPass} onChange={e => setAuthPass(e.target.value)} className="input w-full" />
              {authMsg && <p className="text-red-500 text-xs">{authMsg}</p>}
              <button onClick={handleAuth} disabled={authLoading} className="w-full bg-[#01B2B7] hover:bg-[#018E92] text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-60">
                {authLoading ? 'Procesando...' : authMode === 'register' ? 'Crear cuenta y continuar' : 'Entrar y continuar'}
              </button>
              {/* Magic Link — F7 UX FIX: sin contraseña para usuarios que no recuerdan */}
              {authMode === 'login' && (
                <button
                  onClick={async () => {
                    if (!authEmail) { setAuthMsg('Ingresa tu email primero'); return }
                    setAuthLoading(true)
                    const sb = createClient()
                    const { error } = await sb.auth.signInWithOtp({
                      email: authEmail,
                      options: { emailRedirectTo: `${window.location.origin}/auth/callback?redirect=/checkout` }
                    })
                    setAuthLoading(false)
                    if (error) { setAuthMsg('Error al enviar el enlace'); return }
                    setAuthMsg(' Enlace enviado a tu email. Ábrelo para entrar sin contraseña.')
                  }}
                  disabled={authLoading}
                  className="w-full text-xs text-primary-600 hover:text-primary-700 font-semibold py-2 border border-primary-100 rounded-xl hover:bg-[#E6FBFB] transition-colors"
                >
                   Entrar sin contraseña (link al email)
                </button>
              )}
              <button onClick={() => setShowAuthModal(false)} className="w-full text-sm text-gray-400 hover:text-gray-600 py-1">Cancelar</button>
            </div>
          </div>
        </div>
      )}

      <main id="main-content" className="min-h-screen bg-[#f5f7fb] pb-24">
        {/* Barra de progreso */}
        <div className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-sm text-[#016A6D] font-semibold">
              <Lock className="w-4 h-4" />
              <img src="/azul-badge.png" alt="Pago seguro AZUL" width="28" height="28" className="h-7 w-7 object-contain rounded" />
              <span className="hidden sm:inline text-xs">Pago seguro</span>
            </div>
            {/* Pasos */}
            <div className="hidden min-w-0 items-center gap-1 sm:gap-2">
              {steps.map((s, i) => (
                <div key={s.n} className="flex items-center gap-1.5">
                  <button onClick={() => step > s.n && setStep(s.n)}
                    className={`flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1.5 rounded-full text-xs font-black transition-all ${
                      step === s.n ? 'bg-[#01B2B7] text-white shadow-md scale-105' :
                      step > s.n ? 'bg-[#E6FBFB] text-[#016A6D] cursor-pointer' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                    {step > s.n ? <Check className="w-3 h-3" /> : <span>{s.n}</span>}
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                  {i < steps.length - 1 && (
                    <div className={`w-6 h-1 rounded-full transition-all ${step > s.n ? 'bg-[#01B2B7]' : 'bg-gray-200'}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="text-[10px] text-gray-400 font-medium">Compra segura</div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)] gap-4 lg:gap-6 items-start">

            {/* LEFT */}
            <div className="space-y-5 order-first">

              {/* Paso 1 */}
              <div className={`bg-white rounded-2xl border border-slate-200 shadow-[0_2px_12px_rgba(15,35,65,0.045)] transition-all duration-200 ${
                step === 1 ? 'border-primary-200 shadow-sm' :
                step > 1 ? 'border-[#CCF7F8] cursor-pointer hover:border-[#CCF7F8]' :
                'border-gray-100'
              }`}>
                <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between cursor-pointer" onClick={() => step > 1 && setStep(1)} role="button" tabIndex={step > 1 ? 0 : -1} onKeyDown={e => e.key === 'Enter' && step > 1 && setStep(1)} aria-label="Volver al paso 1">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shrink-0 ${step > 1 ? 'bg-[#01B2B7] text-white' : step === 1 ? 'bg-[#01B2B7] text-white' : 'bg-gray-100 text-gray-400'}`}>
                      {step > 1 ? <Check className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-base">Datos del cliente</p>
                      {step > 1 && <p className="text-xs text-gray-400 mt-0.5">{getValues('nombre')} {getValues('apellido')} · {getValues('email')}</p>}
                    </div>
                  </div>
                  {step > 1 && <span className="text-xs font-bold text-primary-600 bg-[#E6FBFB] px-2.5 py-1 rounded-full">Editar</span>}
                </div>

                {step === 1 && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-3.5 border-t border-slate-100 pt-4">
                    <div className="relative">
                      <User className="absolute left-3.5 top-9 w-4 h-4 text-gray-400" />
                      <label htmlFor="nombre" className="block text-xs font-semibold text-slate-600 mb-1.5">Nombre completo</label>
                      <input id="nombre" {...register('nombre')} placeholder="Nombre y apellido" autoComplete="name"
                        aria-label="Nombre completo"
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-[#CCF7F8] focus:border-[#01B2B7] transition-colors bg-white" />
                      {errors.nombre && <p className="text-red-500 text-xs mt-1"> {errors.nombre.message}</p>}
                    </div>
                    {(errors.nombre || errors.apellido) && (
                      <p className="text-red-500 text-xs -mt-1 flex items-center gap-1"> {errors.nombre?.message ?? errors.apellido?.message}</p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-9 w-4 h-4 text-gray-400" />
                        <label htmlFor="email" className="block text-[11px] font-semibold text-gray-500 mb-1">Correo electrónico</label>
                        <input id="email" {...register('email')} type="email" placeholder="Email" autoComplete="email"
                          aria-label="Correo electrónico"
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500 transition-colors" />
                        {errors.email && <p className="text-red-500 text-xs mt-1"> {errors.email.message}</p>}
                      </div>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-9 w-4 h-4 text-gray-400" />
                        <label htmlFor="telefono" className="block text-[11px] font-semibold text-gray-500 mb-1">Teléfono / WhatsApp</label>
                        <input id="telefono" {...register('telefono')} type="tel" placeholder="WhatsApp / Teléfono" autoComplete="tel"
                          aria-label="Número de teléfono"
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500 transition-colors" />
                        {errors.telefono && <p className="text-red-500 text-xs mt-1"> {errors.telefono.message}</p>}
                      </div>
                    </div>
                    {step === 1 && <button type="button" onClick={nextStep}
                      className="w-full bg-[#01B2B7] hover:bg-[#018E92] active:scale-[0.99] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                      Continuar a dirección de entrega <ChevronRight className="w-4 h-4" />
                    </button>}
                  </div>
                )}
              </div>

                {step === 3 && (
                  <div className="hidden rounded-xl border border-gray-100 bg-white px-3 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-gray-500 mb-1">Datos del cliente</p>
                    <p className="text-base font-bold text-gray-900">{[watch('nombre'), watch('apellido')].filter(Boolean).join(' ') || 'Cargando datos…'}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{watch('email')} · {watch('telefono')}</p>
                  </div>
                )}

              {/* Paso 2 */}
              <div className={`bg-white rounded-3xl border border-slate-200 shadow-sm transition-all duration-200 ${
                (step === 2 || step === 3) ? 'border-primary-200 shadow-sm' :
                step > 2 ? 'border-[#CCF7F8] cursor-pointer hover:border-[#CCF7F8]' :
                'border-gray-100 opacity-50'
              }`}>
                <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between cursor-pointer" onClick={() => step > 2 && setStep(2)} role="button" tabIndex={step > 2 ? 0 : -1} onKeyDown={e => e.key === 'Enter' && step > 2 && setStep(2)} aria-label="Volver al paso 2">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shrink-0 ${step > 2 ? 'bg-[#01B2B7] text-white' : step === 2 ? 'bg-[#01B2B7] text-white' : 'bg-gray-100 text-gray-400'}`}>
                      {step > 2 ? <Check className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-base">Dirección de entrega</p>
                      {step > 2 && <p className="text-xs text-gray-400 mt-0.5">{savedAddresses.find(a => a.id === selectedAddrId)?.direccion_formateada || [getValues('direccion'), getValues('ciudad')].filter(Boolean).join(' · ')}</p>}
                    </div>
                  </div>
                  {step > 2 && <span className="text-xs font-bold text-primary-600 bg-[#E6FBFB] px-2.5 py-1 rounded-full">Editar</span>}
                </div>

                {step === 2 && (
                  <div className="px-4 sm:px-6 pb-5 sm:pb-6 space-y-4 border-t border-slate-100 pt-5">

                    {/* Libreta de direcciones y formulario ampliado */}
                    {savedAddresses.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-gray-500 uppercase">Tus direcciones guardadas</p>
                        {savedAddresses.map((addr:any) => {
                          const isSelected = selectedAddrId === addr.id
                          const detalle = addr.direccion_formateada || [addr.direccion, addr.ciudad, addr.provincia, addr.referencias].filter(Boolean).join(' · ')
                          return (
                            <button key={addr.id} type="button" onClick={() => {
                              setSelectedAddrId(addr.id)
                              setValue('direccion', addr.direccion, { shouldValidate: true })
                              setValue('ciudad', addr.ciudad, { shouldValidate: true })
                            }} className={`w-full text-left p-3 rounded-xl border-2 transition-all ${isSelected ? 'border-primary-500 bg-[#E6FBFB]/50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                              <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-0.5 text-[#016A6D] shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-bold text-gray-900">{addr.etiqueta || 'Dirección'} {addr.principal && <span className="text-[10px] font-semibold text-primary-600 bg-[#E6FBFB] px-1.5 py-0.5 rounded-full ml-1">Principal</span>}</p>
                                  <p className="text-xs text-gray-600 whitespace-normal break-words">{detalle}</p>
                                </div>
                                {isSelected && <Check className="w-5 h-5 text-[#016A6D] shrink-0" />}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    )}

                    {!showAddressEditor && (
                      <div className="flex flex-wrap gap-3">
                        <button type="button" onClick={() => { setSelectedAddrId(null); abrirEditorDireccion() }} className="text-sm text-primary-600 font-semibold flex items-center gap-1">
                          <MapPin className="w-4 h-4"/> {savedAddresses.length ? 'Agregar otra dirección' : 'Agregar dirección de entrega'}
                        </button>
                        {selectedAddrId && (
                          <button type="button" onClick={() => abrirEditorDireccion(savedAddresses.find(a => a.id === selectedAddrId))} className="text-sm text-primary-600 font-semibold">Editar dirección seleccionada</button>
                        )}
                      </div>
                    )}

                    {showAddressEditor && (
                      <div className="rounded-2xl border border-[#CCF7F8] bg-[#E6FBFB]/40 p-4 sm:p-5 space-y-3">
                        <div>
                          <p className="text-base font-bold text-gray-900">{selectedAddrId ? 'Editar dirección de entrega' : 'Nueva dirección de entrega'}</p>
                          <p className="text-xs text-gray-500 mt-1">Incluye todos los detalles que ayuden al mensajero a encontrar tu ubicación.</p>
                        </div>
                        <div className="flex gap-2">
                          {['Casa','Trabajo','Otro'].map(label => (
                            <button key={label} type="button" onClick={() => setAddressDraft(d => ({ ...d, etiqueta: label }))} className={`flex-1 rounded-lg border px-2 py-2.5 text-sm font-semibold ${addressDraft.etiqueta === label ? 'border-[#01B2B7] bg-[#01B2B7] text-white' : 'border-gray-200 bg-white text-gray-600'}`}>{label}</button>
                          ))}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Calle, avenida, número o residencial *</label>
                          <textarea value={addressDraft.direccion} onChange={e => setAddressDraft(d => ({ ...d, direccion: e.target.value }))} placeholder="Ej.: Av. Winston Churchill #25, Residencial Los Robles, casa 4" rows={2} maxLength={300} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm resize-y focus:outline-none focus:border-[#01B2B7]" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Sector o urbanización</label>
                            <input value={addressDraft.sector} onChange={e => setAddressDraft(d => ({ ...d, sector: e.target.value }))} placeholder="Ej.: Piantini, Los Prados" maxLength={120} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm" />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Edificio, torre, apartamento o nivel</label>
                            <input value={addressDraft.complemento} onChange={e => setAddressDraft(d => ({ ...d, complemento: e.target.value }))} placeholder="Ej.: Torre B, apto. 4-C, piso 4" maxLength={160} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm" />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Ciudad o municipio *</label>
                            <select value={addressDraft.ciudad} onChange={e => {
                              const ciudad = e.target.value
                              setAddressDraft(d => ({
                                ...d,
                                ciudad,
                                provincia: PROVINCIA_POR_CIUDAD[ciudad] ?? '',
                                ciudadPersonalizada: ciudad === 'Otra ciudad' ? d.ciudadPersonalizada : '',
                              }))
                            }} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm">
                              {CIUDADES.map(city => <option key={city} value={city}>{city}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Provincia *</label>
                            {addressDraft.ciudad === 'Otra ciudad' ? (
                              <select value={addressDraft.provincia} onChange={e => setAddressDraft(d => ({ ...d, provincia: e.target.value }))} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm">
                                <option value="">Selecciona una provincia</option>
                                {PROVINCIAS_RD.map(provincia => <option key={provincia} value={provincia}>{provincia}</option>)}
                              </select>
                            ) : (
                              <input value={addressDraft.provincia} readOnly aria-readonly="true" className="w-full rounded-xl border border-gray-200 bg-slate-50 px-3 py-3 text-sm text-slate-600" />
                            )}
                          </div>
                        </div>
                        {addressDraft.ciudad === 'Otra ciudad' && (
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Especifica la ciudad o municipio *</label>
                            <input value={addressDraft.ciudadPersonalizada} onChange={e => setAddressDraft(d => ({ ...d, ciudadPersonalizada: e.target.value }))} placeholder="Escribe tu ciudad" maxLength={100} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm" />
                          </div>
                        )}
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Referencias para encontrar la dirección</label>
                          <textarea value={addressDraft.referencias} onChange={e => setAddressDraft(d => ({ ...d, referencias: e.target.value }))} placeholder="Ej.: Frente al supermercado..., portón negro, casa de dos niveles, entrar por la calle lateral. Si es necesario, llamar al llegar." rows={4} maxLength={1000} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm resize-y focus:outline-none focus:border-[#01B2B7]" />
                          <p className="text-[11px] text-gray-400 text-right">{addressDraft.referencias.length}/1000 caracteres</p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => setShowAddressEditor(false)} className="flex-1 rounded-xl bg-white border border-gray-200 py-3 text-sm font-semibold">Cancelar</button>
                          <button type="button" disabled={savingAddress} onClick={guardarDireccionCheckout} className="flex-1 rounded-xl bg-[#01B2B7] hover:bg-[#018E92] text-white py-3 text-sm font-bold disabled:opacity-50">{savingAddress ? 'Guardando…' : 'Guardar dirección y continuar'}</button>
                        </div>
                      </div>
                    )}
                    {!showAddressEditor && selectedAddrId && (
                      <p className="text-xs text-[#016A6D] bg-[#E6FBFB] rounded-lg p-3">Dirección seleccionada. Puedes continuar al siguiente paso.</p>
                    )}

                    {items.some(i => i.product.tipo === 'torico') && (
                      <div className="bg-[#F7F9FC] border border-[#D8E1EE] rounded-xl p-3 flex gap-2 items-start">
                        <span className="text-[#01B2B7] shrink-0"></span>
                        <p className="text-xs text-[#526174] leading-relaxed"><strong>Tu pedido incluye lentes tóricos.</strong> Elaboración de 25 a 45 días.</p>
                      </div>
                    )}

                    {step === 2 && <button type="button" onClick={nextStep}
                      className="w-full bg-[#01B2B7] hover:bg-[#018E92] active:scale-[0.99] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                      Continuar <ChevronRight className="w-4 h-4" />
                    </button>}
                  </div>
                )}
              </div>

              {/* Paso 3 */}
              <div className={`bg-white rounded-3xl border border-slate-200 shadow-sm transition-all duration-200 ${step === 3 ? 'border-[#CCF7F8]' : 'border-slate-200'}`}>
                <div className="px-4 sm:px-6 py-4 flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shrink-0 ${step === 3 ? 'bg-[#01B2B7] text-white' : 'bg-gray-100 text-gray-400'}`}><CreditCard className="w-4 h-4" /></div>
                  <p className="font-bold text-gray-900 text-base">Resumen del pedido y pago</p>
                </div>

                {step === 3 && (
                  <div className="px-4 sm:px-5 pb-5 border-t border-slate-100 pt-4 space-y-4">

                    {/* Resumen compacto del pedido */}
                    <div className="rounded-2xl border border-slate-200/80 bg-[#fbfcfe] px-3.5 sm:px-4 py-4">
                      <div className="w-full min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-3">Tu pedido · {items.reduce((n, item) => n + item.cantidad, 0)} {items.reduce((n, item) => n + item.cantidad, 0) === 1 ? 'producto' : 'productos'}</p>
                        <div className="mt-1 w-full space-y-2">
                          {items.map((item: any, index: number) => {
                            const isColor = item.product?.tipo === 'color'
                            const bilateralDifferent = !isColor && item.ojo_mode === 'AMBOS' && item.misma_receta === false
                            const rx = isColor ? '' : bilateralDifferent
                              ? `OD ${item.sph_od != null ? Number(item.sph_od).toFixed(2) : '—'} / OI ${item.sph_oi != null ? Number(item.sph_oi).toFixed(2) : '—'}`
                              : item.sph != null && Number(item.sph) !== 0 ? `SPH ${Number(item.sph).toFixed(2)}${item.cyl != null ? ` · CYL ${item.cyl}` : ''}${item.axis != null ? ` · AXIS ${item.axis}°` : ''}` : ''
                            const eyes = isColor ? 'Par para ambos ojos' : item.ojo_mode === 'OD' ? 'Ojo derecho' : item.ojo_mode === 'OI' ? 'Ojo izquierdo' : item.ojo_mode === 'AMBOS' ? 'Ambos ojos' : ''
                            return (
                              <div key={item.product.id + '-' + index} className="flex w-full items-center gap-4 rounded-xl border border-slate-100 bg-white p-3">
                                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2">
                                  {item.product.imagen_url ? <Image src={item.product.imagen_url} alt={item.product.nombre} width={96} height={96} className="h-full w-full object-contain" unoptimized /> : <div className="h-full w-full rounded-lg bg-slate-100" />}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-bold leading-snug text-[#002455]">{item.product.nombre}</p>
                                  <p className="mt-1 text-xs font-semibold text-slate-500">Cantidad: {item.cantidad}</p>
                                  {item.color && <span className="mt-2 inline-flex rounded-full bg-[#e5fafa] px-2.5 py-1 text-[11px] font-semibold text-[#00666b]">Color: {item.color}</span>}
                                  {(eyes || rx || item.add_power) && <p className="mt-2 text-[11px] leading-relaxed text-slate-500 break-words">{[eyes, rx, item.add_power ? `ADD ${item.add_power}` : ''].filter(Boolean).join(' · ')}</p>}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                          <div className="mt-2 space-y-1 border-t border-gray-200 pt-2 text-xs">
                            <div className="flex justify-between gap-3 text-gray-600"><span>Subtotal</span><span>RD${sub.toLocaleString()}</span></div>
                            {descuento > 0 && <div className="flex justify-between gap-3 text-[#016A6D]"><span>Descuento</span><span>−RD${descuento.toLocaleString()}</span></div>}
                            <div className="flex justify-between gap-3 text-gray-600"><span>Envío</span><span>{envioGratis ? 'Gratis' : `RD${envio.toLocaleString()}`}</span></div>
                            <div className="flex justify-between gap-3 border-t border-gray-200 pt-2 text-sm font-black text-gray-900"><span>Total a pagar</span><span className="text-primary-700">RD${totalFinal.toLocaleString()}</span></div>
                          </div>
                      </div>
                    </div>

                    {/* Cupón accesible también en compra directa */}
                    <div className="rounded-2xl border border-slate-200/80 px-3.5 py-3.5">
                      {cuponAplicado ? (
                        <div className="flex items-center justify-between gap-2 text-xs text-[#016A6D]">
                          <span className="font-semibold"> Cupón {cupon.toUpperCase()} aplicado · −RD${descuento.toLocaleString()}</span>
                          <button type="button" onClick={() => { setCupon(''); setCuponAplicado(false); setDescuento(0); setCuponEnvioGratis(false); clearCupon() }} className="text-gray-400">Quitar</button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <input value={cupon} onChange={e => setCupon(e.target.value)} onKeyDown={e => e.key === 'Enter' && aplicarCupon()} placeholder="¿Tienes un código de descuento?" className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-primary-500" />
                          <button type="button" onClick={aplicarCupon} className="rounded-lg bg-gray-900 px-3 py-2 text-xs font-bold text-white">Usar</button>
                        </div>
                      )}
                    </div>

                    {/* Método de pago — solo AZUL */}
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-700">Método de pago</p>

                      {/* Tarjeta — AZUL */}
                      <div className="bg-white border border-[#D8E1EE] rounded-xl p-3.5">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-5 h-5 rounded-full border-2 border-[#002455] flex items-center justify-center shrink-0">
                            <div className="w-2.5 h-2.5 bg-[#002455] rounded-full"/>
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-900 text-sm">Tarjeta de crédito / débito</p>
                            <p className="text-xs text-gray-400">Procesado por AZUL</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <img src="/visa-blue.png" alt="Visa" width={36} height={14} className="h-4 object-contain" />
                            <img src="/mastercard.png" alt="Mastercard" width={44} height={18} className="h-5 object-contain" />
                            <img src="/azul-badge.png" alt="AZUL" width={28} height={28} className="h-7 w-7 object-contain rounded" />
                          </div>
                        </div>
                        <div className="flex items-start gap-2 bg-[#F7F9FC] rounded-xl px-3 py-2.5">
                          <img src="/azul-badge.png" alt="AZUL" width={20} height={20} className="h-5 w-5 object-contain rounded shrink-0 mt-0.5" />
                          <p className="text-xs text-[#002455] leading-relaxed">
                            Completarás el pago en la plataforma segura de <strong>AZUL</strong>. ContactGo <strong>no almacena</strong> los datos de tu tarjeta.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* T&C */}
                    <div className="flex items-start gap-3 cursor-pointer" onClick={() => setAceptaTerminos(!aceptaTerminos)} role="checkbox" aria-checked={aceptaTerminos} tabIndex={0} onKeyDown={e => e.key === 'Enter' || e.key === ' ' ? setAceptaTerminos(!aceptaTerminos) : null}>
                      <div className={`w-5 h-5 rounded-lg border-2 shrink-0 mt-0.5 flex items-center justify-center transition-all ${aceptaTerminos ? 'bg-[#01B2B7] border-primary-600' : 'border-gray-300 hover:border-primary-400'}`}>
                        {aceptaTerminos && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed select-none">
                        He leído y acepto los{' '}
                        <a href="/terminos" target="_blank" onClick={e => e.stopPropagation()} className="text-primary-600 font-semibold hover:underline">Términos y Condiciones</a>
                        {', '}la{' '}
                        <a href="/privacidad" target="_blank" onClick={e => e.stopPropagation()} className="text-primary-600 font-semibold hover:underline">Política de Privacidad</a>
                        {' '}y la{' '}
                        <a href="/politica-receta" target="_blank" onClick={e => e.stopPropagation()} className="text-primary-600 font-semibold hover:underline">Política de Receta</a>
                      </p>
                    </div>

                    {/* Botón pagar */}
                    <button
                      onClick={handleSubmit(data => {
                        if (!aceptaTerminos) { toast.error('Acepta los Términos y Condiciones para continuar'); return }
                        if (!disclaimerAceptado) { setShowDisclaimer(true); return }
                        // Cada intento de pago requiere su propia aceptación del aviso médico.
                        setDisclaimerAceptado(false)
                        createOrder(data)
                      })}
                      disabled={loading || !aceptaTerminos}
                      className="w-full bg-[#002455] hover:bg-[#001f4a] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all text-base shadow-md shadow-blue-950/10">
                      {loading ? (
                        <>
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Conectando con AZUL...
                        </>
                      ) : (
                        <>
                          <span> Pagar ahora</span>
                          <ChevronRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    {/* Trust badges — solo 1 fila limpia */}
                    <div className="flex items-center justify-center gap-4 pt-1">
                      <img src="/visa-blue.png" alt="Visa" width={36} height={14} className="h-4 object-contain opacity-60" />
                      <img src="/mastercard.png" alt="Mastercard" width={44} height={18} className="h-5 object-contain opacity-60" />
                      <img src="/visa-secure.png" alt="Visa Secure" width={44} height={18} className="h-5 object-contain opacity-60" />
                      <img src="/mastercard-id-check.png" alt="Mastercard ID Check" width={52} height={20} className="h-5 object-contain opacity-60" />
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                      <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />
                      <span>Pago seguro · SSL · 3D Secure · ContactGo no almacena datos de tarjetas</span>
                    </div>

                  </div>
                )}
              </div>
            </div>

            {/* RIGHT — resumen sticky */}
            <div className="hidden">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm lg:sticky lg:top-20 overflow-hidden">
                {/* Header */}
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="font-black text-gray-900 text-sm">Resumen del pedido</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{items.length} {items.length===1?'producto':'productos'}</p>
                  </div>
                  {items.some(i => (i as any).suscripcion) && (
                    <span className="text-[10px] bg-[#E6FBFB] text-[#016A6D] px-2 py-1 rounded-full font-bold flex items-center gap-1">
                       Con suscripción
                    </span>
                  )}
                </div>

                {/* Items */}
                <div className="p-3 space-y-2 max-h-40 overflow-y-auto border-b border-gray-50">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      {item.product.imagen_url && (
                        <Image src={item.product.imagen_url||"/placeholder-lens.png"} alt={item.product.nombre} width={40} height={40} className="w-10 h-10 object-contain rounded-lg bg-gray-50 shrink-0 border border-gray-100" unoptimized />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <p className="text-xs font-semibold text-gray-900 leading-tight line-clamp-2 flex-1">{item.product.nombre}</p>
                          <button onClick={() => removeByIndex(idx)} className="text-gray-300 hover:text-red-500 transition-colors shrink-0 ml-1" title="Eliminar">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                        <EntregaBadge tipo={(item.product as any).tipo ?? 'esferico'} nombre={item.product.nombre} sph={item.sph} variant="checkout" />
                        <div className="flex flex-wrap gap-1 mt-1">
                          {(item as any).ojo && (item as any).ojo !== 'AMBOS' && (
                            <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${(item as any).ojo === 'OD' ? 'bg-[#EEF2F8] text-[#002455]' : 'bg-[#E6FBFB] text-[#016A6D]'}`}>
                              {(item as any).ojo === 'OD' ? ' OD' : ' OI'}
                            </span>
                          )}
                          {item.sph != null && <span className="text-[9px] bg-[#F7F9FC] text-[#002455] px-1.5 py-0.5 rounded font-mono font-bold">Esf. {Number(item.sph)>0?`+${Number(item.sph).toFixed(2)}`:Number(item.sph).toFixed(2)}</span>}
                          {(item as any).cyl != null && (item as any).cyl !== 0 && <span className="text-[9px] bg-[#F7F9FC] text-[#002455] px-1.5 py-0.5 rounded font-mono font-bold">Cil. {Number((item as any).cyl).toFixed(2)}</span>}
                          {(item as any).axis && <span className="text-[9px] bg-[#F7F9FC] text-[#002455] px-1.5 py-0.5 rounded font-mono font-bold">{(item as any).axis}°</span>}
                          {(item as any).add_power && <span className="text-[9px] bg-[#F7F9FC] text-[#526174] px-1.5 py-0.5 rounded font-mono font-bold">Ad. {(item as any).add_power}</span>}
                          {(item as any).color && <span className="text-[9px] bg-[#F7F9FC] text-[#002455] px-1.5 py-0.5 rounded font-bold">{(item as any).color}</span>}
                          {/* Tamaño / variante */}
                          {(item as any).size && (
                            <span className="text-[9px] bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded font-bold">
                               {(item as any).size}
                            </span>
                          )}
                        </div>
                        {/* Suscripción */}
                        {(item as any).suscripcion && (
                          <div className="mt-1 bg-[#E6FBFB] border border-[#CCF7F8] rounded-lg px-2 py-1">
                            <p className="text-[9px] font-black text-[#016A6D] leading-tight">
                               Suscripción · {labelFrecuencia((item as any).suscripcion)}
                            </p>
                            <p className="text-[9px] text-[#016A6D] leading-tight">
                              {labelDescuento((item as any).suscripcion)} · Cancela cuando quieras
                            </p>
                          </div>
                        )}
                        <div className="flex justify-between items-center mt-1.5">
                          <div className="flex items-center gap-1">
                            <button onClick={() => updateItem(idx, Math.max(1, item.cantidad - 1))}
                              className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-xs transition-colors">−</button>
                            <span className="text-xs font-bold text-gray-700 w-5 text-center">{item.cantidad}</span>
                            <button onClick={() => updateItem(idx, item.cantidad + 1)}
                              className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-xs transition-colors">+</button>
                          </div>
                          <div className="text-right">
                            {/* Precio original tachado si hay descuento */}
                            {(item as any).suscripcion && (item as any).precio_original &&
                             (item as any).precio_original > (item as any).precio_final && (
                              <p className="text-[9px] text-gray-400 line-through leading-none">
                                RD${((item as any).precio_original * item.cantidad).toLocaleString()}
                              </p>
                            )}
                            <span className="text-xs font-bold text-gray-900">
                              RD${(Number((item as any).precio_final ?? item.product.precio)*item.cantidad).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cupón — si viene del carrito, mostrar banner; si no, input */}
                <div className="p-3 border-b border-gray-50">
                  {cuponAplicado ? (
                    <div className="flex items-center justify-between bg-[#E6FBFB] border border-[#CCF7F8] rounded-xl px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#016A6D] shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-[#016A6D]">Cupón aplicado</p>
                          <p className="text-[11px] text-[#016A6D] font-mono">{cupon.toUpperCase()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-[#016A6D]">−RD${descuento.toLocaleString()}</span>
                        <button onClick={() => { setCupon(''); setCuponAplicado(false); setDescuento(0); setCuponEnvioGratis(false); clearCupon() }}
                          className="text-gray-400 hover:text-red-500 text-xs"></button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">

                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
                          <input value={cupon} onChange={e => setCupon(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && aplicarCupon()}
                            placeholder="Código de cupón"
                            className="w-full pl-8 pr-3 py-2.5 border-2 border-gray-200 rounded-xl text-xs focus:outline-none focus:border-primary-500 transition-colors" />
                        </div>
                        <button onClick={aplicarCupon} className="bg-gray-900 hover:bg-gray-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-colors">
                          Usar
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Totales */}
                <div className="p-3 space-y-1.5">
                  {/* Descuento por suscripción */}
                  {items.some(i => (i as any).suscripcion) && (() => {
                    const ahorro = items.reduce((acc, i) => {
                      if (!(i as any).suscripcion) return acc
                      const orig = (i as any).precio_original ?? i.product.precio
                      const fin  = (i as any).precio_final    ?? i.product.precio
                      return acc + (orig - fin) * i.cantidad
                    }, 0)
                    return ahorro > 0 ? (
                      <div className="flex justify-between text-xs font-bold mb-2 bg-[#F7F9FC] border border-[#CCF7F8] rounded-xl px-3 py-2">
                        <span className="text-[#016A6D] flex items-center gap-1"> Ahorro suscripción</span>
                        <span className="text-[#016A6D]">−RD${Math.round(ahorro).toLocaleString()}</span>
                      </div>
                    ) : null
                  })()}

                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-700">RD${sub.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Envío</span>
                    <span className={envio===0 ? 'text-[#016A6D] font-bold' : 'font-medium text-gray-700'}>
                      {envio===0 ? ' Gratis' : `RD$${envio}`}
                    </span>
                  </div>
                  {/* La fecha por producto se muestra junto a cada artículo mediante EntregaBadge. */}
                  {descuento > 0 && (
                    <div className="flex justify-between text-sm text-[#016A6D] font-bold">
                      <span>Cupón</span><span>−RD${descuento.toLocaleString()}</span>
                    </div>
                  )}
                  {/* Total destacado */}
                  <div className="bg-gray-50 rounded-xl px-3 py-3 flex justify-between items-center mt-1">
                    <span className="font-black text-gray-900">Total</span>
                    <span className="font-black text-xl text-primary-600">RD${totalFinal.toLocaleString()}</span>
                  </div>

                  {envio > 0 && sub > 0 && (
                    <div className="bg-[#E6FBFB] border border-[#CCF7F8] rounded-xl px-3 py-2.5 text-xs text-[#016A6D] text-center font-semibold flex items-center justify-center gap-1.5">
                       Agrega <strong className="font-black">RD${(8000-sub).toLocaleString()}</strong> más y el envío es GRATIS
                    </div>
                  )}
                  {envio === 0 && (
                    <div className="bg-[#E6FBFB] border border-[#CCF7F8] rounded-xl px-3 py-2 text-xs text-[#016A6D] text-center font-semibold">
                       ¡Tu envío es gratis!
                    </div>
                  )}

                  {/* Trust badges */}
                  <div className="flex items-center justify-center gap-3 pt-2 border-t border-gray-50">
                    <span className="text-[9px] text-gray-400 flex items-center gap-1"> SSL</span>
                    <span className="text-[9px] text-gray-400">·</span>
                    <span className="text-[9px] text-gray-400 flex items-center gap-1"> AZUL</span>
                    <span className="text-[9px] text-gray-400">·</span>
                    <span className="text-[9px] text-gray-400 flex items-center gap-1"> 3D Secure</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
