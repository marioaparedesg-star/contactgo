'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase'
import Footer from '@/components/ui/Footer'
import { LoyaltySection } from '@/components/ui/LoyaltySection'
import {
  User, Package, MapPin, Phone, Mail, Edit2, Check, X, Plus, Trash2, LogOut,
  ChevronRight, FileText, CreditCard, Lock, Fingerprint, ShieldCheck,
  Eye, EyeOff, KeyRound, Repeat, Calendar, RefreshCw
} from 'lucide-react'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { getRangoEntregaDesdeFecha } from '@/lib/delivery-times'
import Link from 'next/link'
import { startAuthentication, startRegistration } from '@simplewebauthn/browser'

// ─── Detección de autenticador biométrico del dispositivo ────────────────────
async function passkeyAvailable(): Promise<boolean> {
  try {
    if (typeof window === 'undefined' || !window.PublicKeyCredential) return false
    if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function') return false
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
  } catch { return false }
}

// ─── Componente principal ────────────────────────────────────────────────────
export default function CuentaPage() {
  const router = useRouter()

  const [user, setUser]       = useState<any>(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [perfil, setPerfil]   = useState<any>(null)
  const [perfilListo, setPerfilListo] = useState(false)
  const [pedidos, setPedidos] = useState<any[]>([])
  const [pedidosLoading, setPedidosLoading] = useState(true)
  const [selectedPedido, setSelectedPedido] = useState<any>(null)
  const [suscripciones, setSuscripciones]   = useState<any[]>([])
  const [itemsPedido, setItemsPedido]   = useState<any[]>([])
  const [historialPedido, setHistorialPedido] = useState<any[]>([])
  const [cancelandoSub, setCancelandoSub] = useState<any>(null)
  const [cancelConfirm, setCancelConfirm] = useState<any>(null)
  const [motivoCancel, setMotivoCancel] = useState('')
  const [cancelLoading, setCancelLoading] = useState(false)
  const [loadingPedido, setLoadingPedido] = useState(false)
  const [tab, setTab] = useState('')  // ← siempre empieza vacío (evita hydration mismatch)
  const [editando, setEditando] = useState(false)
  const [form, setForm]       = useState({ nombre: '', telefono: '' })
  const [direcciones, setDirecciones] = useState<any[]>([])
  const [nuevaDireccion, setNuevaDireccion] = useState('')
  const [nuevaCiudad, setNuevaCiudad]   = useState('Santo Domingo')
  const [showAddDir,    setShowAddDir]    = useState(false)              // formulario nueva dirección
  const [newDirData,    setNewDirData]    = useState({ etiqueta:'Casa', direccion:'', ciudad:'Santo Domingo', referencias:'' })
  const [agregandoDir, setAgregandoDir] = useState(false)
  const [modo, setModo]       = useState('login')
  const [email, setEmail]     = useState('')
  const [pass, setPass]       = useState('')
  const [showAuthPass, setShowAuthPass] = useState(false)
  const [nombre, setNombre]   = useState('')
  const [apellido, setApellido] = useState('')
  const [fechaNacimiento, setFechaNacimiento] = useState('')
  const [telefono, setTelefono] = useState('')
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false)
  const [aceptaPromociones, setAceptaPromociones] = useState(false)
  const [loading, setLoading] = useState(false)
  const [recetas, setRecetas] = useState<any[]>([])
  const [agregandoReceta, setAgregandoReceta] = useState(false)
  const [recetaForm, setRecetaForm] = useState({
    nombre:'Mi receta',diagnostico:'',od_sph:'',od_cyl:'',od_axis:'',
    oi_sph:'',oi_cyl:'',oi_axis:'',add_power:''
  })
  const [agregandoPago, setAgregandoPago] = useState(false)
  const [pagoForm, setPagoForm] = useState({ titular:'', ultimos4:'', vencimiento:'' })
  const [pagos, setPagos]     = useState<any[]>([])
  const [msg, setMsg]         = useState('')

  // ── Contraseña ──
  const [showPassSection, setShowPassSection] = useState(false)
  const [passForm, setPassForm] = useState({ actual: '', nueva: '', confirmar: '' })
  const [showPass, setShowPass] = useState({ actual: false, nueva: false, confirmar: false })
  const [passMsg, setPassMsg] = useState<{type:'ok'|'err', text:string}|null>(null)
  const [loadingPass, setLoadingPass] = useState(false)

  // ── Passkey (Face ID / Huella) ──
  const [passkeySupported, setPasskeySupported] = useState(false)
  const [passkeyRegistered, setPasskeyRegistered] = useState(false)
  const [passkeyMsg, setPasskeyMsg] = useState<{type:'ok'|'err', text:string}|null>(null)
  const [loadingPasskey, setLoadingPasskey] = useState(false)

  useEffect(() => {
    if (!user) { setPasskeyRegistered(false); return }
    let active = true
    fetch('/api/auth/passkey', { cache: 'no-store' })
      .then(async (response) => response.ok ? response.json() : { passkeys: [] })
      .then((data) => { if (active) setPasskeyRegistered(Array.isArray(data.passkeys) && data.passkeys.length > 0) })
      .catch(() => { if (active) setPasskeyRegistered(false) })
    return () => { active = false }
  }, [user])
  const [reordering, setReordering] = useState<string|null>(null) // ← Movido aquí: ANTES de los early returns

  // ── useEffect principal — blindado contra crashes Safari iOS ────────────────
  useEffect(() => {
    // Si el cliente llegó desde Agregar al carrito, abrir directamente el registro.
    const params = new URLSearchParams(window.location.search)
    if (params.get('modo') === 'registro') setModo('registro')

    // 1. Leer hash de URL post-hydration (nunca durante SSR)
    try {
      const hash = window.location.hash.replace('#', '')
      const validTabs = ['perfil','pedidos','suscripciones','recetas','direcciones','pagos']
      if (validTabs.includes(hash)) setTab(hash)
    } catch {}

    // 2. Passkey — con .catch() para Safari iOS (puede rechazar la promesa)
    passkeyAvailable()
      .then(v => setPasskeySupported(v))
      .catch(() => setPasskeySupported(false))

    // 3. localStorage — con try-catch para Safari private mode
    setPasskeyRegistered(false)

    // 4. Cargar datos del usuario
    const sb = createClient()
    sb.auth.getUser()
      .then(({ data: { user } }) => {
        setAuthChecked(true)
        if (!user) return
        setUser(user)
        Promise.allSettled([
          sb.from('profiles').select('*').eq('id', user.id).single(),
          sb.from('orders').select('*, order_items(*, product:products(id,nombre,tipo,slug,imagen_url))').eq('user_id', user.id).order('created_at', { ascending: false }),
          sb.from('addresses').select('*').eq('user_id', user.id).order('created_at'),
          sb.from('saved_prescriptions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
          sb.from('subscriptions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        ]).then(async ([rPerfil, rOrdenes, rDirs, rRecetas, rSubs]) => {
          const perfilDb = rPerfil.status === 'fulfilled' ? rPerfil.value.data : null
          const nombreSesion = user.user_metadata?.nombre || user.user_metadata?.full_name ||
            [user.user_metadata?.first_name, user.user_metadata?.last_name].filter(Boolean).join(' ') ||
            user.email?.split('@')[0] || ''
          const perfilVisible = {
            ...(perfilDb || {}),
            nombre: perfilDb?.nombre || nombreSesion,
            telefono: perfilDb?.telefono || user.phone || user.user_metadata?.telefono || user.user_metadata?.phone || '',
            email: perfilDb?.email || user.email || '',
          }
          setPerfil(perfilVisible)
          setForm({ nombre: perfilVisible.nombre, telefono: perfilVisible.telefono })
          setPerfilListo(true)
          if (rOrdenes.status === 'fulfilled') {
            const ordenes = rOrdenes.value.data || []
            const ids = ordenes.map((pedido: any) => pedido.id).filter(Boolean)
            if (ids.length) {
              // Conteo independiente: el embed anidado puede venir vacío por la relación,
              // aunque los productos sí estén disponibles al abrir el detalle.
              const { data: lineas } = await sb.from('order_items').select('order_id').in('order_id', ids)
              const conteos = (lineas || []).reduce((acc: Record<string, number>, linea: any) => {
                acc[linea.order_id] = (acc[linea.order_id] || 0) + 1
                return acc
              }, {})
              setPedidos(ordenes.map((pedido: any) => ({
                ...pedido,
                item_count: conteos[pedido.id] ?? pedido.order_items?.length ?? 0,
              })))
            } else {
              setPedidos([])
            }
          }
          if (rDirs.status === 'fulfilled')     setDirecciones(rDirs.value.data || [])
          if (rRecetas.status === 'fulfilled')  setRecetas(rRecetas.value.data || [])
          if (rSubs.status === 'fulfilled')     setSuscripciones(rSubs.value.data || [])
        }).catch(err => {
          console.error('[cuenta] load error:', err)
        }).finally(() => {
          // La lista vacía solo se muestra cuando la carga terminó, incluso si falla.
          setPedidosLoading(false)
        })
      })
      .catch(err => { console.error('[cuenta] getUser error:', err); setAuthChecked(true) })
  }, [])

  // Reposicionar cada sección al inicio al cambiar de pestaña (especialmente Safari móvil).
  useEffect(() => {
    if (!tab) return
    try { window.history.replaceState(null, '', `#${tab}`) } catch {}
    // Wait for the active account section to render before scrolling it into view.
    requestAnimationFrame(() => {
      const section = document.querySelector('[data-account-section="active"]')
      if (section) section.scrollIntoView({ block: 'start', behavior: 'auto' })
      else window.scrollTo({ top: 0, behavior: 'auto' })
    })
  }, [tab])

  // ── Cambiar contraseña ──
  const cambiarContrasena = async (e: React.FormEvent) => {
    e.preventDefault()
    setPassMsg(null)
    if (passForm.nueva.length < 8) {
      setPassMsg({ type:'err', text:'La contraseña nueva debe tener al menos 8 caracteres.' }); return
    }
    if (passForm.nueva !== passForm.confirmar) {
      setPassMsg({ type:'err', text:'Las contraseñas nuevas no coinciden.' }); return
    }
    setLoadingPass(true)
    const sb = createClient()
    // Verificar contraseña actual
    const { error: signInErr } = await sb.auth.signInWithPassword({ email: user.email, password: passForm.actual })
    if (signInErr) {
      setPassMsg({ type:'err', text:'La contraseña actual es incorrecta.' })
      setLoadingPass(false); return
    }
    const { error } = await sb.auth.updateUser({ password: passForm.nueva })
    if (error) {
      setPassMsg({ type:'err', text: error.message })
    } else {
      setPassMsg({ type:'ok', text:'¡Contraseña cambiada exitosamente! ' })
      setPassForm({ actual:'', nueva:'', confirmar:'' })
      setShowPassSection(false)
    }
    setLoadingPass(false)
  }

  // ── Registrar Passkey ──
  const handleRegisterPasskey = async () => {
    setLoadingPasskey(true)
    setPasskeyMsg(null)
    try {
      const optionsResponse = await fetch('/api/auth/passkey/register-options', { method: 'POST' })
      const payload = await optionsResponse.json()
      if (!optionsResponse.ok) throw new Error(payload.error || 'No se pudo iniciar el registro.')
      const credential = await startRegistration({ optionsJSON: payload.options })
      const verifyResponse = await fetch('/api/auth/passkey/register-verify', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeId: payload.challengeId, response: credential }),
      })
      const result = await verifyResponse.json()
      if (!verifyResponse.ok) throw new Error(result.error || 'No se pudo verificar el dispositivo.')
      setPasskeyRegistered(true)
      setPasskeyMsg({ type: 'ok', text: 'Face ID / huella registrado y verificado correctamente.' })
    } catch (error: any) {
      setPasskeyMsg({ type: 'err', text: error?.name === 'NotAllowedError' ? 'Registro cancelado en el dispositivo.' : (error?.message || 'No se pudo registrar el acceso biométrico.') })
    } finally { setLoadingPasskey(false) }
  }

  const handleRemovePasskey = async () => {
    setLoadingPasskey(true)
    setPasskeyMsg(null)
    try {
      const response = await fetch('/api/auth/passkey', { method: 'DELETE' })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'No se pudo eliminar el acceso biométrico.')
      setPasskeyRegistered(false)
      setPasskeyMsg({ type: 'ok', text: 'Se eliminó el acceso biométrico de esta cuenta.' })
    } catch (error: any) {
      setPasskeyMsg({ type: 'err', text: error?.message || 'No se pudo eliminar el acceso biométrico.' })
    } finally { setLoadingPasskey(false) }
  }

  const detectarDiagnostico = (f: typeof recetaForm) => {
    const sph = parseFloat(f.od_sph || f.oi_sph || '0')
    const cyl = parseFloat(f.od_cyl || f.oi_cyl || '0')
    const add = parseFloat(f.add_power || '0')
    const tieneCyl = cyl !== 0 && (f.od_cyl || f.oi_cyl)
    const tieneAdd = add > 0 && f.add_power
    if (tieneAdd && sph < 0 && tieneCyl) return 'Presbicia + Miopía + Astigmatismo'
    if (tieneAdd && sph < 0)  return 'Presbicia + Miopía'
    if (tieneAdd && sph >= 0) return 'Presbicia'
    if (sph < 0 && tieneCyl)  return 'Miopía + Astigmatismo'
    if (sph > 0 && tieneCyl)  return 'Hipermetropía + Astigmatismo'
    if (tieneCyl)             return 'Astigmatismo'
    if (sph < 0)              return 'Miopía'
    if (sph > 0)              return 'Hipermetropía'
    return ''
  }

  const guardarReceta = async () => {
    const sb = createClient()
    const diagnostico = detectarDiagnostico(recetaForm)
    const { data, error } = await sb.from('saved_prescriptions').insert({
      user_id: user.id,
      nombre: recetaForm.nombre.trim() || 'Mi receta',
      od_sph: recetaForm.od_sph ? Number(recetaForm.od_sph) : null,
      od_cyl: recetaForm.od_cyl ? Number(recetaForm.od_cyl) : null,
      od_axis: recetaForm.od_axis ? Number(recetaForm.od_axis) : null,
      oi_sph: recetaForm.oi_sph ? Number(recetaForm.oi_sph) : null,
      oi_cyl: recetaForm.oi_cyl ? Number(recetaForm.oi_cyl) : null,
      oi_axis: recetaForm.oi_axis ? Number(recetaForm.oi_axis) : null,
      add_power: recetaForm.add_power ? Number(recetaForm.add_power) : null,
      notas: diagnostico || null,
    }).select().single()
    if (error) { toast.error('No se pudo guardar la receta. Verifica los valores e inténtalo de nuevo.'); return }
    if (data) {
      setRecetas(r => [data, ...r])
      setAgregandoReceta(false)
      setRecetaForm({ nombre:'Mi receta',diagnostico:'',od_sph:'',od_cyl:'',od_axis:'',oi_sph:'',oi_cyl:'',oi_axis:'',add_power:'' })
    }
  }

  const eliminarReceta = async (id: string) => {
    const sb = createClient()
    await sb.from('saved_prescriptions').delete().eq('id', id)
    setRecetas(r => r.filter(x => x.id !== id))
  }

  const guardarPago = async () => {
    if (!pagoForm.titular || !pagoForm.ultimos4 || !pagoForm.vencimiento) return
    const sb = createClient()
    const { data } = await sb.from('payment_methods').insert({ user_id: user.id, ...pagoForm, tipo:'tarjeta', principal: pagos.length === 0 }).select().single()
    if (data) { setPagos(p => [...p, data]); setAgregandoPago(false); setPagoForm({ titular:'', ultimos4:'', vencimiento:'' }) }
  }

  const eliminarPago = async (id: string) => {
    const sb = createClient()
    await sb.from('payment_methods').delete().eq('id', id)
    setPagos(p => p.filter(x => x.id !== id))
  }

  const guardarPerfil = async () => {
    const sb = createClient()
    await sb.from('profiles').update({ nombre: form.nombre, telefono: form.telefono }).eq('id', user.id)
    setPerfil((p: any) => ({ ...p, ...form }))
    setEditando(false)
  }

  const agregarDireccion = async () => {
    if (!newDirData.direccion.trim()) return
    const sb = createClient()
    const { data, error } = await sb.from('addresses').insert({
      user_id: user.id,
      etiqueta:    newDirData.etiqueta,
      direccion:   newDirData.direccion,
      ciudad:      newDirData.ciudad,
      referencias: newDirData.referencias || null,
      principal:   direcciones.length === 0,
    }).select().single()
    if (error) { alert(error.message); return }
    if (data) {
      setDirecciones(d => [...d, data])
      setShowAddDir(false)
      setNewDirData({ etiqueta:'Casa', direccion:'', ciudad:'Santo Domingo', referencias:'' })
    }
  }

  const marcarPrincipal = async (id: string) => {
    const sb = createClient()
    await sb.from('addresses').update({ principal: false }).eq('user_id', user.id)
    await sb.from('addresses').update({ principal: true }).eq('id', id)
    setDirecciones(ds => ds.map(d => ({ ...d, principal: d.id === id })))
  }

  const eliminarDireccion = async (id: string) => {
    const sb = createClient()
    await sb.from('addresses').delete().eq('id', id)
    setDirecciones(d => d.filter(x => x.id !== id))
  }

  const cerrarSesion = async () => {
    const sb = createClient()
    await sb.auth.signOut()
    window.location.reload()
  }

  const cancelarSuscripcion = async (sub: any, confirmar = false) => {
    setCancelLoading(true)
    try {
      const res = await fetch('/api/suscripciones/cancelar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription_id: sub.id, motivo: motivoCancel, confirmar_pedido: confirmar }),
      })
      const data = await res.json()
      if (!res.ok) { alert(data.error ?? 'Error'); return }

      if (data.requiere_confirmacion) {
        // Mostrar modal de confirmación con info del cobro
        setCancelConfirm({ ...data, sub })
        setCancelandoSub(null)
      } else {
        // Cancelada
        setSuscripciones(ss => ss.filter(s => s.id !== sub.id))
        setCancelandoSub(null)
        setCancelConfirm(null)
        setMotivoCancel('')
        const msg = data.pedido_id
          ? ' Suscripción cancelada. Tu último pedido fue generado — lo verás en Pedidos.'
          : ' Suscripción cancelada correctamente.'
        alert(msg)
      }
    } finally { setCancelLoading(false) }
  }

  const verPedido = async (p: any) => {
    setSelectedPedido(p)
    setLoadingPedido(true)
    const sb = createClient()
    // Refresca el estado actual del pedido desde DB (no usar snapshot en memoria)
    const [{ data: pedidoFresh }, { data: items }, { data: historial }] = await Promise.all([
      sb.from('orders').select('*').eq('id', p.id).single(),
      sb.from('order_items').select('*, product:products(id,nombre,tipo,slug,imagen_url)').eq('order_id', p.id),
      sb.from('order_status_history').select('*').eq('order_id', p.id).order('created_at', { ascending: true }),
    ])
    if (pedidoFresh) {
      setSelectedPedido(pedidoFresh)
      // Actualiza también en la lista de pedidos
      setPedidos(ps => ps.map(x => x.id === p.id ? { ...pedidoFresh, item_count: x.item_count ?? x.order_items?.length ?? 0 } : x))
    }
    setItemsPedido(items || [])
    setHistorialPedido(historial || [])
    setLoadingPedido(false)

    // Suscripción en tiempo real para actualizaciones de estado
    // Nombre único por apertura: reutilizar el mismo canal ya suscrito lanza
    // "cannot add postgres_changes callbacks after subscribe()" (Sentry JAVASCRIPT-NEXTJS-1E).
    const channel = sb.channel(`pedido-${p.id}-${Date.now()}`)
      .on('postgres_changes', {
        event: 'UPDATE', schema: 'public', table: 'orders',
        filter: 'id=eq.' + p.id
      }, ({ new: updated }) => {
        // orders recibe UPDATE también por cambios de pago u otros campos.
        // Solo refrescar el historial cuando el estado realmente cambió.
        setSelectedPedido((prev: any) => {
          const estadoCambio = prev?.estado !== updated.estado
          if (estadoCambio) {
            // El trigger de Supabase es la fuente única del historial.
            // Volver a leerlo evita duplicar eventos localmente por cada UPDATE.
            sb.from('order_status_history')
              .select('*')
              .eq('order_id', p.id)
              .order('created_at', { ascending: true })
              .then(({ data, error }) => {
                if (!error && data) setHistorialPedido(data)
              })
          }
          return { ...prev, ...updated }
        })
        setPedidos(ps => ps.map(x => x.id === p.id ? { ...x, estado: updated.estado } : x))
      })
      .subscribe()

    // Guardar referencia para desuscribir al cerrar
    return () => { sb.removeChannel(channel) }
  }

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMsg('')
    const sb = createClient()
    const { error } = await sb.auth.signInWithPassword({ email, password: pass })
    if (error) { setMsg('Email o contraseña incorrectos'); setLoading(false); return }
    const next = new URLSearchParams(window.location.search).get('next')
    window.location.href = next?.startsWith('/') && !next.startsWith('//') ? next : '/cuenta'
  }

  const loginConPasskey = async () => {
    setMsg('')
    setLoading(true)
    try {
      const optionsResponse = await fetch('/api/auth/passkey/authentication-options', { method: 'POST' })
      const optionsPayload = await optionsResponse.json()
      if (!optionsResponse.ok) throw new Error(optionsPayload.error || 'No se pudo iniciar el acceso biométrico.')
      const assertion = await startAuthentication({ optionsJSON: optionsPayload.options })
      const verifyResponse = await fetch('/api/auth/passkey/authentication-verify', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeId: optionsPayload.challengeId, response: assertion }),
      })
      const verifyPayload = await verifyResponse.json()
      if (!verifyResponse.ok) throw new Error(verifyPayload.error || 'La autenticación biométrica no fue válida.')
      const sb = createClient()
      const { error } = await sb.auth.verifyOtp({ token_hash: verifyPayload.token_hash, type: 'magiclink' })
      if (error) throw new Error('No se pudo crear la sesión. Intenta con tu contraseña.')
      const next = new URLSearchParams(window.location.search).get('next')
      window.location.href = next?.startsWith('/') && !next.startsWith('//') ? next : '/cuenta'
    } catch (error: any) {
      setMsg(error?.name === 'NotAllowedError' ? 'Acceso biométrico cancelado.' : (error?.message || 'No se pudo iniciar sesión con Face ID / huella.'))
      setLoading(false)
    }
  }

  const registro = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setMsg('')
    // FIX (2026-08-27): Mario encontró un cliente real (Gisselle Sánchez)
    // registrada sin teléfono — el input HTML decía "required" pero eso
    // por sí solo no es una garantía real (se puede evadir). 34% de los
    // perfiles existentes (17 de 50) no tenían teléfono guardado. Se
    // agrega validación real en el código, no solo en el HTML.
    const telefonoLimpio = telefono.replace(/\D/g, '')
    if (telefonoLimpio.length < 10) {
      setMsg('Ingresa un número de teléfono válido (10 dígitos) — lo necesitamos para avisarte sobre tus pedidos.')
      setLoading(false)
      return
    }
    if (nombre.trim().length < 2 || apellido.trim().length < 2) { setMsg('Completa tu nombre y apellido.'); setLoading(false); return }
    if (!fechaNacimiento) { setMsg('Ingresa tu fecha de nacimiento.'); setLoading(false); return }
    if (!aceptaPrivacidad) { setMsg('Debes aceptar las Condiciones de uso y confirmar que has leído la Política de privacidad.'); setLoading(false); return }
    const edad = (Date.now() - new Date(fechaNacimiento + 'T00:00:00').getTime()) / (365.25 * 24 * 60 * 60 * 1000)
    if (!Number.isFinite(edad) || edad < 18) { setMsg('Debes tener 18 años o más para crear una cuenta.'); setLoading(false); return }
    const nombreCompleto = nombre.trim() + ' ' + apellido.trim()
    const nextPath = new URLSearchParams(window.location.search).get('next') || '/cuenta'
    const sb = createClient()
    const { data, error } = await sb.auth.signUp({ email, password: pass, options: { emailRedirectTo: window.location.origin + '/auth/callback?next=' + encodeURIComponent(nextPath), data: { nombre: nombreCompleto, telefono, fecha_nacimiento: fechaNacimiento, referral_code: (() => { try { return localStorage.getItem('cg_referral_code') || '' } catch { return '' } })(), acepta_privacidad: true, terminos_version: '2026-11-14-v1', privacidad_version: '2026-11-14-v1', privacidad_aceptada_at: new Date().toISOString(), marketing_consent: aceptaPromociones, marketing_consent_version: '2026-11-14-v1', marketing_consent_source: 'registro_web' } } })
    if (error) {
      const raw = String(error.message || '').toLowerCase()
      const friendly = raw.includes('password should contain') || raw.includes('password does not meet')
        ? 'Tu contraseña necesita al menos una mayúscula, una minúscula, un número y un símbolo.'
        : raw.includes('already registered') || raw.includes('already been registered')
          ? 'Este correo ya tiene una cuenta. Inicia sesión o recupera tu contraseña.'
          : raw.includes('password')
            ? 'La contraseña no cumple los requisitos. Revisa los caracteres e inténtalo de nuevo.'
            : 'No pudimos crear la cuenta. Verifica tus datos e inténtalo nuevamente.'
      setMsg(friendly); setLoading(false); return
    }
    if (data.user) {
      const { error: profileError } = await sb.from('profiles').upsert({ id: data.user.id, email, nombre: nombreCompleto, telefono, fecha_nacimiento: fechaNacimiento, role: 'customer' })
      if (profileError) {
        console.error('[cuenta] profile save error:', profileError)
        setMsg('Tu cuenta se creó, pero no pudimos guardar todos tus datos. Inicia sesión y completa tu perfil desde Mi cuenta.')
        setLoading(false)
        return
      }
      if (data.session) {
        const consentResponse = await fetch('/api/email/consent', {
          method: 'POST',
          headers: { Authorization: `Bearer ${data.session.access_token}` },
        })
        if (!consentResponse.ok) {
          setMsg('Tu cuenta se creó, pero no pudimos guardar tus preferencias. Inicia sesión nuevamente o contacta a soporte antes de continuar.')
          setLoading(false)
          return
        }
      }
      // Evento estándar para GTM (X Ads "GTM Sign up", GA4, y cualquier otra
      // plataforma que escuche este nombre de evento en el dataLayer)
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'sign_up', method: 'email' })
      }
      if (data.session) {
        window.location.href = nextPath.startsWith('/') && !nextPath.startsWith('//') ? nextPath : '/cuenta'
      } else {
        setMsg('Te enviamos un correo para confirmar tu cuenta. Confirma tu email y luego podrás continuar con tu carrito.')
      }
    }
    setLoading(false)
  }

  const ESTADO: Record<string, string> = {
    recibido:'bg-blue-50 text-blue-700', pago_aprobado:'bg-emerald-50 text-emerald-700', pendiente:'bg-yellow-50 text-yellow-700', confirmado:'bg-blue-50 text-blue-700',
    preparando:'bg-purple-50 text-purple-700', fabricante:'bg-amber-50 text-amber-700', enviado:'bg-indigo-50 text-indigo-700', transito:'bg-cyan-50 text-cyan-700',
    entregado:'bg-green-50 text-green-700', cancelado:'bg-red-50 text-red-700'
  }

  // ──────────────────────────────────── LOGIN SCREEN ──────────────────────────
  if (!authChecked) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!user) return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-teal-50/50 flex items-center justify-center px-4 py-8 pb-24">
      <div className="w-full max-w-md">
        <div className="mb-5 flex items-center">
          <button type="button" onClick={() => {
            if (window.history.length > 1) router.back()
            else router.push('/catalogo')
          }}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-primary-700">
            <svg className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            Volver a la tienda
          </button>
        </div>

        <div className="mb-5 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-primary-700 text-white shadow-lg shadow-teal-900/15">
            <User className="h-8 w-8" />
          </div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-teal-700">CONTACTGO</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {modo === 'login' ? '¡Qué bueno verte!' : 'Crea tu cuenta'}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {modo === 'login' ? 'Inicia sesión para continuar con tus compras.' : 'Regístrate y guarda tus datos para comprar más fácil.'}
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-7">
          <div className="mb-6 grid grid-cols-2 rounded-2xl bg-slate-100 p-1.5">
            <button type="button" onClick={() => { setModo('login'); setMsg('') }}
              className={"rounded-xl px-3 py-3 text-sm font-bold transition-all " + (modo==='login' ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/70' : 'text-slate-500 hover:text-slate-800')}>
              Iniciar sesión
            </button>
            <button type="button" onClick={() => { setModo('registro'); setMsg('') }}
              className={"rounded-xl px-3 py-3 text-sm font-bold transition-all " + (modo==='registro' ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/70' : 'text-slate-500 hover:text-slate-800')}>
              Crear cuenta
            </button>
          </div>

          {msg && (
            <div role="alert" className="mb-5 flex items-start gap-2.5 rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
              <span>{msg}</span>
            </div>
          )}

          <form onSubmit={modo==='login' ? login : registro} className="space-y-4">
            {modo==='registro' && (<>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Nombre</label>
                  <input type="text" autoComplete="given-name" value={nombre} onChange={e => setNombre(e.target.value)} required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[16px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                    placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Apellido</label>
                  <input type="text" autoComplete="family-name" value={apellido} onChange={e => setApellido(e.target.value)} required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[16px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                    placeholder="Tu apellido" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Fecha de nacimiento</label>
                <input type="date" value={fechaNacimiento} onChange={e => setFechaNacimiento(e.target.value)} max={new Date(Date.now()-18*365.25*24*60*60*1000).toISOString().split('T')[0]} required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[16px] text-slate-900 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-500/10" />
                <p className="mt-1.5 text-xs text-slate-400">Registro disponible para mayores de 18 años.</p>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Teléfono <span className="text-rose-500">*</span></label>
                <input type="tel" autoComplete="tel" value={telefono} onChange={e => setTelefono(e.target.value)} required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[16px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                  placeholder="809-000-0000" />
                <p className="mt-1.5 text-xs text-slate-400">Lo usamos para avisarte sobre tus pedidos.</p>
              </div>
            </>)}

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Correo electrónico</label>
              <input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[16px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                placeholder="tu@email.com" />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Contraseña</label>
              <div className="relative">
                <input type={showAuthPass ? 'text' : 'password'} autoComplete={modo === 'login' ? 'current-password' : 'new-password'} value={pass} onChange={e => setPass(e.target.value)} required minLength={6}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 pr-12 text-[16px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowAuthPass(v => !v)} aria-label={showAuthPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 transition hover:text-primary-700">
                  {showAuthPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {modo === 'registro' && (
                <p className="mt-2 text-xs leading-relaxed text-slate-500">Incluye al menos una mayúscula, una minúscula, un número y un símbolo.</p>
              )}
            </div>

            {modo === 'login' && (
              <p className="text-right">
                <Link href="/cuenta/reset-password" className="text-sm font-semibold text-primary-700 hover:text-teal-700 hover:underline">
                  ¿Olvidaste tu contraseña?
                </Link>
              </p>
            )}

            {modo === 'registro' && (
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-600">
                  <input type="checkbox" checked={aceptaPrivacidad} onChange={e => setAceptaPrivacidad(e.target.checked)} required className="mt-1 h-4 w-4 shrink-0 accent-teal-600" />
                  <span>Acepto las <Link href="/terminos" target="_blank" className="font-semibold text-primary-700 underline">Condiciones de uso</Link> y confirmo que he leído la <Link href="/privacidad" target="_blank" className="font-semibold text-primary-700 underline">Política de privacidad</Link>. Es obligatorio para crear mi cuenta.</span>
                </label>
                <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-600">
                  <input type="checkbox" checked={aceptaPromociones} onChange={e => setAceptaPromociones(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-teal-600" />
                  <span>Quiero recibir ofertas, descuentos, novedades y recomendaciones de ContactGo. Puedo retirar mi autorización cuando quiera.</span>
                </label>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-teal-500 to-primary-700 px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50">
              {loading ? 'Procesando...' : modo==='login' ? 'Iniciar sesión' : 'Crear mi cuenta'}
            </button>
          </form>

          {modo === 'login' && passkeySupported && (
            <div className="mt-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-medium text-slate-400">o continúa con</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              <button onClick={loginConPasskey}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-400 hover:bg-teal-50/40">
                <Fingerprint className="h-5 w-5 text-primary-700" />
                Entrar con Face ID / Huella digital
              </button>
            </div>
          )}
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">Tus datos están protegidos. Compra con confianza en ContactGo.</p>
      </div>
    </div>
  )

  // ──────────────────────────────────── APP SCREEN ──────────────────────────
  // ── Repetir pedido en 1 clic ──────────────────────────────────────────────
  const reorderPedido = async (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation()
    setReordering(orderId)
    try {
      const res = await fetch('/api/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      })
      const data = await res.json()
      if (data.items?.length) {
        try { sessionStorage.setItem('reorder_items', JSON.stringify(data.items)) } catch {}
        toast.success(' Llevándote al carrito...')
        router.push('/cart?reorder=1')
      }
    } catch { toast.error('Error al repetir el pedido') }
    finally { setReordering(null) }
  }


  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header premium */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-20 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {tab !== '' && (
              <button onClick={() => setTab('')}
                className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors mr-1">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-sm shadow-teal-100">
              <span className="text-white font-black text-base">{perfilListo ? (perfil?.nombre || user.email || 'C')[0].toUpperCase() : ''}</span>
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm leading-tight">{perfilListo ? (perfil?.nombre || 'Mi cuenta') : <span className="inline-block h-3 w-24 rounded bg-gray-200 animate-pulse" />}</p>
              <p className="text-[11px] text-gray-400 leading-tight">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Volver a la tienda — visible siempre */}
            <Link href="/catalogo"
              className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary-600 transition-colors px-3 py-2 rounded-xl hover:bg-teal-50 font-medium border border-gray-200 hover:border-primary-200">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
              Tienda
            </Link>
            <Link href="/" className="sm:hidden flex items-center justify-center w-8 h-8 rounded-xl bg-gray-100 hover:bg-teal-50 transition-colors">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} points="9 22 9 12 15 12 15 22" />
              </svg>
            </Link>
            <button onClick={cerrarSesion}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-500 transition-colors px-3 py-2 rounded-xl hover:bg-red-50 font-medium">
              <LogOut className="w-3.5 h-3.5" /> Salir
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4">
        {/* Dashboard ContactGo — responsive desktop/mobile */}
        {tab === '' ? (
          <div className="space-y-5 pb-4">
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#002455] to-[#01B2B7] px-4 py-3.5 text-white shadow-md shadow-blue-950/10">
              <div className="relative z-10 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Tu espacio ContactGo</p>
                <h1 className="mt-1 text-xl font-black tracking-tight">{perfilListo ? `Hola, ${(perfil?.nombre || user.email?.split('@')[0] || 'bienvenido').split(' ')[0]}` : 'Hola'}</h1>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-white/85">Gestiona tus pedidos, recetas y datos de entrega desde un solo lugar.</p>
                <button onClick={() => setTab('pedidos')} className="mt-2.5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#002455] shadow-sm transition hover:bg-slate-100">
                  Ver mis pedidos <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-16 h-32 w-32 rounded-full border-[14px] border-white/10 sm:right-8 sm:bottom-[-90px] sm:h-72 sm:w-72" />
              <div aria-hidden="true" className="pointer-events-none absolute right-8 top-5 h-24 w-24 rounded-full bg-white/10 blur-2xl sm:right-24 sm:top-8 sm:h-36 sm:w-36" />
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
                <div>
                  <h2 className="font-bold text-slate-900">Pedidos recientes</h2>
                  <p className="mt-0.5 text-xs text-slate-500">Consulta el estado de tus compras</p>
                </div>
                <button onClick={() => setTab('pedidos')} className="shrink-0 text-sm font-bold text-[#008F98] hover:text-[#002455]">Ver todos <ChevronRight className="inline h-4 w-4" /></button>
              </div>
              {pedidosLoading ? (
                <div className="px-5 py-8 text-center text-sm text-slate-400" aria-live="polite">
                  <span className="mx-auto mb-2 block h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-[#01B2B7]" />
                  Cargando tus pedidos...
                </div>
              ) : pedidos.length === 0 ? (
                <div className="px-5 py-8 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-400"><Package className="h-6 w-6" /></div>
                  <p className="text-sm font-semibold text-slate-700">Todavía no tienes pedidos</p>
                  <p className="mt-1 text-xs text-slate-500">Cuando realices una compra, podrás seguirla desde aquí.</p>
                  <Link href="/catalogo" className="mt-4 inline-flex min-h-10 items-center rounded-xl bg-[#002455] px-4 py-2 text-sm font-bold text-white hover:bg-[#00366B]">Explorar catálogo</Link>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {pedidos.slice(0, 3).map(p => (
                    <button key={p.id} onClick={() => verPedido(p)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01B2B7]">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50">{p.order_items?.[0]?.product?.imagen_url ? <img src={p.order_items[0].product.imagen_url} alt={p.order_items[0].nombre || 'Producto'} className="h-full w-full object-contain p-1"/> : <Package className="h-5 w-5 text-slate-300"/>}</div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">Pedido #{String(p.numero_orden || p.id).slice(-6).toUpperCase()}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{new Date(p.created_at || p.fecha).toLocaleDateString('es-DO',{day:'numeric',month:'short',year:'numeric'})} · {p.item_count ?? p.order_items?.length ?? 0} {(p.item_count ?? p.order_items?.length ?? 0) === 1 ? 'producto' : 'productos'}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-sm font-bold text-slate-900">RD${Number(p.total || 0).toLocaleString('es-DO')}</p>
                        <span className={`mt-1 inline-flex rounded-full px-2 py-1 text-[10px] font-bold capitalize ${ESTADO[p.estado] || 'bg-slate-100 text-slate-600'}`}>{({recibido:'Recibido',pago_aprobado:'Pago aprobado',pendiente:'Pendiente',confirmado:'Confirmado',preparando:'Preparando',fabricante:'En proceso especial',enviado:'Enviado',transito:'En tránsito',entregado:'Entregado',cancelado:'Cancelado'} as Record<string,string>)[String(p.estado||'').toLowerCase()] || p.estado || 'Pendiente'}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-4 py-4 sm:px-5">
                <h2 className="font-bold text-slate-900">Tu cuenta</h2>
                <p className="mt-0.5 text-xs text-slate-500">Accesos rápidos a tu información</p>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  {id:'pedidos', label:'Mis pedidos', desc:'Historial y seguimiento de compras', icon:Package, tint:'bg-blue-50 text-[#002455]'},
                  {id:'recetas', label:'Mis recetas', desc:'Graduaciones y prescripciones guardadas', icon:FileText, tint:'bg-teal-50 text-[#009BA3]'},
                  {id:'direcciones', label:'Mis direcciones', desc:'Lugares de entrega guardados', icon:MapPin, tint:'bg-violet-50 text-violet-600'},
                  {id:'perfil', label:'Mis datos', desc:'Nombre, correo y teléfono', icon:User, tint:'bg-amber-50 text-amber-600'},
                  {id:'suscripciones', label:'Suscripciones', desc:'Gestiona tus entregas automáticas', icon:Repeat, tint:'bg-emerald-50 text-emerald-600'},

                  {id:'seguridad', label:'Seguridad', desc:'Contraseña y acceso biométrico', icon:ShieldCheck, tint:'bg-slate-100 text-slate-700'},
                ].map(item => (
                  <button key={item.id} onClick={() => setTab(item.id)} className="flex min-h-[66px] w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01B2B7] sm:px-5">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tint}`}><item.icon className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-slate-900">{item.label}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{item.desc}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                  </button>
                ))}
              </div>
            </section>

            <button onClick={cerrarSesion} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
              <LogOut className="h-4 w-4" /> Cerrar sesión
            </button>
          </div>
        ) : null}

        {/* TAB: PEDIDOS */}
        {tab==='pedidos' && (
          <div data-account-section="active" className="scroll-mt-20 space-y-3">
            <div className="flex items-end justify-between gap-3 px-1 pb-1">
              <div>
                <h1 className="text-xl font-black tracking-tight text-[#002455]">Mis pedidos</h1>
                <p className="mt-1 text-xs text-slate-500">Consulta tus compras y sigue cada entrega.</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{pedidos.length} {pedidos.length === 1 ? 'pedido' : 'pedidos'}</span>
            </div>
            {pedidosLoading ? (
              <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center text-sm text-slate-400 shadow-sm" aria-live="polite">
                <span className="mx-auto mb-3 block h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#01B2B7]" />
                Cargando tus pedidos...
              </div>
            ) : pedidos.length===0 ? (
              <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center shadow-sm">
                <Package className="mx-auto mb-3 h-12 w-12 text-slate-200" />
                <p className="font-semibold text-slate-700">Todavía no tienes pedidos</p>
                <p className="mt-1 text-sm text-slate-500">Cuando realices una compra, podrás consultar su progreso aquí.</p>
                <Link href="/catalogo" className="mt-4 inline-flex min-h-10 items-center rounded-xl bg-[#002455] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#00366B]">Explorar catálogo</Link>
              </div>
            ) : pedidos.map(p => {
              const estadoLabel: Record<string,string> = { recibido:'Recibido', confirmado:'Confirmado', pago_aprobado:'Pago aprobado', preparando:'Preparando pedido', fabricante:'En proceso especial', enviado:'Enviado', transito:'En tránsito', entregado:'Entregado', cancelado:'Cancelado', pendiente:'Pendiente' }
              const estado = String(p.estado || 'pendiente').toLowerCase()
              const firstItem = p.order_items?.[0]
              const statusClass = ESTADO[estado] || 'bg-slate-100 text-slate-600'
              return (
                <button key={p.id} onClick={() => verPedido(p)}
                  className="w-full rounded-2xl border border-slate-100 bg-white p-3.5 text-left shadow-sm transition hover:border-slate-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01B2B7]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                      {firstItem?.product?.imagen_url ? <img src={firstItem.product.imagen_url} alt={firstItem.nombre || firstItem.product?.nombre || 'Producto'} className="h-full w-full object-contain p-1" /> : <Package className="h-6 w-6 text-slate-300" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">Pedido #{String(p.numero_orden || p.id).slice(-6).toUpperCase()}</p>
                      <p className="mt-1 text-xs text-slate-500">{new Date(p.created_at || p.fecha).toLocaleDateString('es-DO',{day:'numeric',month:'short',year:'numeric'})} · {p.item_count ?? p.order_items?.length ?? 0} {(p.item_count ?? p.order_items?.length ?? 0) === 1 ? 'producto' : 'productos'}</p>
                      <span className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${statusClass}`}>{estadoLabel[estado] || p.estado || 'Pendiente'}</span>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-black text-[#002455]">RD${Number(p.total || 0).toLocaleString('es-DO')}</p>
                      <ChevronRight className="ml-auto mt-2 h-4 w-4 text-slate-300" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
                    <span className="font-medium text-slate-500">Ver detalles y seguimiento</span>
                    <span className="font-semibold text-[#008F98]">Consultar pedido</span>
                  </div>
                </button>
              )
            })}
          </div>
        )}


        {/* TAB: SUSCRIPCIONES */}
        {tab==='suscripciones' && (
          <div data-account-section="active" className="scroll-mt-20 space-y-3 pt-1">
            {/* Encabezado de sección */}
            <div className="mb-2">
              <h2 className="font-black text-gray-900 text-lg">Suscripciones</h2>
              <p className="text-xs text-gray-400 mt-0.5">Entregas automáticas con descuento garantizado</p>
            </div>

            {suscripciones.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
                <div className="w-14 h-14 bg-violet-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Repeat className="w-7 h-7 text-violet-400" />
                </div>
                <p className="font-bold text-gray-800 mb-1">Sin suscripciones aún</p>
                <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                  Activa la suscripción al comprar y recibe tus lentes automáticamente con hasta 15% de descuento.
                </p>
                <Link href="/catalogo"
                  className="mt-5 inline-flex items-center gap-2 bg-teal-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-600 transition-colors">
                  Ver catálogo →
                </Link>
              </div>
            ) : suscripciones.map(s => {
              let items: any[] = []
              try { items = typeof s.items === 'string' ? JSON.parse(s.items) : (s.items ?? []) } catch {}
              const proxDias = s.proximo_envio ? Math.ceil((new Date(s.proximo_envio).getTime() - Date.now()) / 86400000) : null
              const FREQ: Record<string,string> = { '15_dias':'Cada 15 días', mensual:'Mensual', bimestral:'Bimestral', trimestral:'Cada 3 meses'}
              const totalBruto = items.reduce((a: number, i: any) => a + (i.precio ?? 0) * (i.cantidad ?? 1), 0)
              const totalDesc  = Math.round(totalBruto * (1 - (s.descuento_pct ?? 0) / 100))
              const ahorro     = totalBruto - totalDesc
              const urgente    = proxDias != null && proxDias <= 3

              return (
                <div key={s.id} className={`rounded-2xl border overflow-hidden shadow-sm transition-all ${s.activa ? 'bg-white border-gray-100' : 'bg-gray-50 border-gray-200 opacity-70'}`}>

                  {/* Banda superior de estado */}
                  <div className={`px-4 py-2 flex items-center justify-between ${s.activa ? 'bg-gradient-to-r from-teal-500 to-emerald-600' : 'bg-gray-200'}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${s.activa ? 'bg-white animate-pulse' : 'bg-gray-400'}`} />
                      <span className="text-xs font-bold text-white/90">
                        {s.activa ? 'Suscripción activa' : 'Pausada'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold bg-white/20 text-white px-2 py-0.5 rounded-full">
                        {FREQ[s.frecuencia] ?? s.frecuencia}
                      </span>
                      {s.descuento_pct > 0 && (
                        <span className="text-[10px] font-bold bg-white text-primary-700 px-2 py-0.5 rounded-full">
                          -{s.descuento_pct}% OFF
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4">
                    {/* Productos */}
                    <div className="space-y-2 mb-3">
                      {items.map((item: any, i: number) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center shrink-0 text-sm"></div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-sm leading-tight">{item.nombre}{item.size ? ` · ${item.size}` : ''}</p>
                            {(item.sph != null || item.ojo) && (
                              <p className="text-[10px] font-mono text-blue-600 mt-0.5">
                                {[item.sph!=null?`Esf. ${parseFloat(item.sph)>0?'+':''}${item.sph}`:null,item.cyl?`Cil. ${item.cyl}`:null,item.ojo].filter(Boolean).join(' · ')}
                              </p>
                            )}
                            {item.color && <p className="text-[10px] text-gray-400 mt-0.5">Color: {item.color}</p>}
                          </div>
                          <p className="text-xs font-bold text-gray-700 shrink-0">×{item.cantidad}</p>
                        </div>
                      ))}
                    </div>

                    {/* Precio + ahorro */}
                    <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between mb-3">
                      <div>
                        <p className="text-xs text-gray-400">Precio por entrega</p>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="font-black text-gray-900">RD${totalDesc.toLocaleString()}</span>
                          {ahorro > 0 && <span className="text-[10px] text-gray-400 line-through">RD${totalBruto.toLocaleString()}</span>}
                        </div>
                      </div>
                      {ahorro > 0 && (
                        <div className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1.5 rounded-xl text-right">
                          <p className="text-[10px] font-medium">Ahorras</p>
                          <p>RD${ahorro.toLocaleString()}</p>
                        </div>
                      )}
                    </div>

                    {/* Próxima entrega */}
                    {s.proximo_envio && (
                      <div className={`flex items-center gap-2 rounded-xl px-3 py-2.5 mb-3 ${urgente ? 'bg-amber-50 border border-amber-100' : 'bg-blue-50'}`}>
                        <Calendar className={`w-3.5 h-3.5 shrink-0 ${urgente ? 'text-amber-600' : 'text-blue-500'}`} />
                        <div className="flex-1">
                          <p className={`text-[10px] font-semibold ${urgente ? 'text-amber-600' : 'text-blue-500'}`}>Próxima entrega</p>
                          <p className={`text-xs font-bold ${urgente ? 'text-amber-800' : 'text-blue-800'}`}>
                            {new Date(s.proximo_envio).toLocaleDateString('es-DO',{day:'numeric',month:'long',year:'numeric'})}
                          </p>
                        </div>
                        <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${urgente ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                          {proxDias === 0 ? 'Hoy' : proxDias === 1 ? 'Mañana' : `${proxDias} días`}
                        </span>
                      </div>
                    )}

                    {s.direccion_texto && (
                      <p className="text-[10px] text-gray-400 flex items-center gap-1 mb-3">
                        <MapPin className="w-3 h-3" />{s.direccion_texto}
                      </p>
                    )}

                    {/* Cancelar */}
                    <button onClick={() => { setCancelandoSub(s); setMotivoCancel('') }}
                      className="w-full border border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500 hover:bg-red-50 rounded-xl py-2.5 text-xs font-semibold transition-all flex items-center justify-center gap-1.5">
                      <X className="w-3.5 h-3.5" /> Cancelar suscripción
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Modal: motivo cancelación */}
        {cancelandoSub && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <p className="font-black text-gray-900">Cancelar suscripción</p>
                <button onClick={() => setCancelandoSub(null)} className="p-1.5 hover:bg-gray-100 rounded-xl"><X className="w-4 h-4 text-gray-500" /></button>
              </div>
              <div className="p-5 space-y-4">
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <p className="text-amber-800 font-semibold text-sm">¿Seguro que quieres cancelar?</p>
                  <p className="text-amber-600 text-xs mt-1">Perderás el descuento del {cancelandoSub.descuento_pct}% y las entregas automáticas.</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Motivo (opcional)</label>
                  <select value={motivoCancel} onChange={e => setMotivoCancel(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-300">
                    <option value="">Seleccionar motivo...</option>
                    <option value="ya_no_uso_lentes">Ya no uso lentes de contacto</option>
                    <option value="precio">El precio es muy alto</option>
                    <option value="cambio_de_lente">Cambié de tipo de lente</option>
                    <option value="problemas_entrega">Problemas con las entregas</option>
                    <option value="pausar_temporalmente">Solo quiero pausar temporalmente</option>
                    <option value="otro">Otro motivo</option>
                  </select>
                </div>
              </div>
              <div className="px-5 pb-5 flex gap-3">
                <button onClick={() => setCancelandoSub(null)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl text-sm transition-colors">
                  Mantener
                </button>
                <button onClick={() => cancelarSuscripcion(cancelandoSub)} disabled={cancelLoading}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl text-sm transition-colors disabled:opacity-60">
                  {cancelLoading ? 'Procesando...' : 'Cancelar suscripción'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: confirmación de cobro pendiente */}
        {cancelConfirm && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="font-black text-gray-900"> Pedido pendiente de pago</p>
              </div>
              <div className="p-5 space-y-3">
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <p className="text-red-800 font-semibold text-sm leading-snug">{cancelConfirm.mensaje}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total a cobrar</span>
                  <span className="font-black text-gray-900 text-lg">RD${cancelConfirm.total_pendiente?.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-400 text-center">Se procesará el cobro con la tarjeta registrada</p>
              </div>
              <div className="px-5 pb-5 space-y-2">
                <button onClick={() => cancelarSuscripcion(cancelConfirm.sub, true)} disabled={cancelLoading}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl text-sm transition-colors disabled:opacity-60">
                  {cancelLoading ? 'Procesando...' : 'Aceptar cobro y cancelar suscripción'}
                </button>
                <button onClick={() => { setCancelConfirm(null); setMotivoCancel('') }}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl text-sm transition-colors">
                  Mantener mi suscripción
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB: RECETAS */}
        {tab==='recetas' && (
          <div data-account-section="active" className="scroll-mt-20 space-y-3">

            {/* Recetas guardadas */}
            {recetas.map(r => (
                <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-900 text-sm">{r.nombre}</p>
                    <div className="flex items-center gap-1.5">
                      {r.notas && <span className="text-xs font-semibold px-2 py-0.5 bg-teal-50 text-primary-700 rounded-full capitalize">{r.notas}</span>}
                      {r.created_at && <span className="text-xs text-gray-400">{new Date(r.created_at).toLocaleDateString('es-DO')}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {[['OD Derecho',r.od_sph,r.od_cyl,r.od_axis,r.add_power],['OI Izquierdo',r.oi_sph,r.oi_cyl,r.oi_axis,r.add_power]].map(([label,sph,cyl,axis,add]) => (
                      <div key={String(label)} className="bg-gray-50 rounded-xl p-3">
                        <p className="text-xs font-bold text-gray-500 mb-1.5">{label}</p>
                        <div className="space-y-1 text-xs font-mono">
                          {sph != null && <p><span className="text-gray-400">Esfera </span><span className="font-bold text-gray-800">{Number(sph) > 0 ? '+' : ''}{sph}</span></p>}
                          {cyl != null && <p><span className="text-gray-400">Cil. </span><span className="font-bold text-gray-800">{cyl}</span></p>}
                          {axis != null && <p><span className="text-gray-400">Eje </span><span className="font-bold text-gray-800">{String(axis).padStart(3,'0')}°</span></p>}
                          {add != null && <p><span className="text-gray-400">Ad. </span><span className="font-bold text-gray-800">{add}</span></p>}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Botones acción */}
                  <div className="flex gap-2">
                    <a href={`/receta?od_sph=${r.od_sph ?? ''}&od_cyl=${r.od_cyl ?? ''}&od_axis=${r.od_axis ?? ''}&oi_sph=${r.oi_sph ?? ''}&oi_cyl=${r.oi_cyl ?? ''}&oi_axis=${r.oi_axis ?? ''}&od_add=${r.add_power ?? ''}&oi_add=${r.add_power ?? ''}`}
                      className="flex-1 bg-teal-500 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-teal-600 transition-colors">
                       Ver mis lentes
                    </a>
                    <button onClick={() => eliminarReceta(r.id)}
                      className="px-3 py-2.5 bg-red-50 text-red-500 rounded-xl text-xs font-semibold hover:bg-red-100 transition-colors">
                      Eliminar
                    </button>
                  </div>
                </div>
            ))}

            {!agregandoReceta && (
              <button onClick={() => setAgregandoReceta(true)}
                className="w-full bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-center gap-2 text-[#002455] hover:border-teal-400 transition-colors text-sm font-semibold">
                <Plus className="w-4 h-4" /> Ingresar receta manualmente
              </button>
            )}

            {/* Formulario manual */}
            {agregandoReceta && (
              <div className="bg-white rounded-2xl border border-primary-200 shadow-sm p-4 space-y-3">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-gray-900 text-sm">Nueva receta</p>
                  
                </div>
                <input value={recetaForm.nombre} onChange={e => setRecetaForm(f => ({...f,nombre:e.target.value}))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-400"
                  placeholder="Nombre (ej: Receta 2025)" />
                {(recetaForm.od_sph||recetaForm.oi_sph) && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5 text-sm text-blue-800 font-semibold">
                    Diagnóstico: {detectarDiagnostico(recetaForm)||'—'}
                  </div>
                )}
                {[['OD Ojo Derecho','od'],['OI Ojo Izquierdo','oi']].map(([label,side]) => (
                  <div key={side}>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-2">{label}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                          { label: 'Esfera (SPH)', key: 'sph', ph: '-2.50',  hint: 'Tu graduación principal' },
                          { label: 'Cilindro (CYL)', key: 'cyl', ph: '-0.75', hint: 'Astigmatismo' },
                          { label: 'Eje (AXIS)', key: 'axis', ph: '180',    hint: 'Orientación' },
                          
                        ].map(({ label: fieldLabel, key: fieldKey, ph, hint }) => {
                        const k = side+'_'+fieldKey
                        return (
                          <div key={fieldKey}>
                            <p className="text-xs text-gray-500 font-semibold mb-0.5">{fieldLabel}</p>
                            <p className="text-[9px] text-gray-400 mb-1">{hint}</p>
                            <input value={(recetaForm as any)[k]} onChange={e => setRecetaForm(f => ({...f,[k]:e.target.value}))}
                              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                              placeholder={ph} />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
                <div>
                  <label className="text-xs text-gray-500 font-semibold mb-1 block">Adición (ADD) · ambos ojos</label>
                  <input value={recetaForm.add_power} onChange={e => setRecetaForm(f => ({...f,add_power:e.target.value}))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                    placeholder="+1.50 (si aplica)" inputMode="decimal" />
                </div>
                <div className="flex gap-2">
                  <button onClick={async () => {
                    if (!recetaForm.od_sph && !recetaForm.oi_sph) { toast.error('Ingresa al menos la esfera de un ojo.'); return }
                    const axisValues = [recetaForm.od_axis, recetaForm.oi_axis].filter(Boolean).map(Number)
                    if (axisValues.some(v => !Number.isInteger(v) || v < 1 || v > 180)) { toast.error('El eje debe estar entre 0° y 180°.'); return }
                    const diagnostico = detectarDiagnostico(recetaForm)
                    const sb = createClient()
                    const { data, error } = await sb.from('saved_prescriptions').insert({
                      user_id: user.id,
                      nombre: recetaForm.nombre.trim() || 'Mi receta',
                      od_sph: recetaForm.od_sph ? Number(recetaForm.od_sph) : null,
                      od_cyl: recetaForm.od_cyl ? Number(recetaForm.od_cyl) : null,
                      od_axis: recetaForm.od_axis ? Number(recetaForm.od_axis) : null,
                      oi_sph: recetaForm.oi_sph ? Number(recetaForm.oi_sph) : null,
                      oi_cyl: recetaForm.oi_cyl ? Number(recetaForm.oi_cyl) : null,
                      oi_axis: recetaForm.oi_axis ? Number(recetaForm.oi_axis) : null,
                      add_power: recetaForm.add_power ? Number(recetaForm.add_power) : null,
                      notas: diagnostico || null,
                    }).select().single()
                    if (error || !data) { toast.error('No se pudo guardar la receta. Inténtalo de nuevo.'); return }
                    setRecetas(rs => [data, ...rs])
                    setAgregandoReceta(false)
                    setRecetaForm({ nombre:'Mi receta',diagnostico:'',od_sph:'',od_cyl:'',od_axis:'',oi_sph:'',oi_cyl:'',oi_axis:'',add_power:'' })
                    toast.success('Receta guardada correctamente.')
                  }} className="flex-1 bg-teal-500 text-white py-2.5 rounded-xl text-sm font-semibold">Guardar receta</button>
                  <button onClick={() => { setAgregandoReceta(false);  }}
                    className="flex-1 bg-gray-100 text-gray-600 py-2.5 rounded-xl text-sm font-semibold">Cancelar</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: PERFIL */}
        {tab==='perfil' && (
          <div data-account-section="active" className="scroll-mt-20 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
              <h2 className="font-bold text-gray-900">Información personal</h2>
              {!editando ? (
                <button onClick={() => setEditando(true)}
                  className="flex items-center gap-1.5 text-sm text-primary-600 font-semibold bg-teal-50 px-3 py-1.5 rounded-lg hover:bg-teal-50 transition-colors">
                  <Edit2 className="w-3.5 h-3.5" /> Editar
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={guardarPerfil} className="flex items-center gap-1 text-sm text-white font-semibold bg-green-500 px-3 py-1.5 rounded-lg"><Check className="w-3.5 h-3.5" /> Guardar</button>
                  <button onClick={() => setEditando(false)} className="flex items-center gap-1 text-sm text-gray-500 font-semibold bg-gray-100 px-3 py-1.5 rounded-lg"><X className="w-3.5 h-3.5" /> Cancelar</button>
                </div>
              )}
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">Nombre completo</label>
                {editando ? (
                  <input value={form.nombre} onChange={e => setForm(f => ({...f,nombre:e.target.value}))}
                    className="w-full border border-primary-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 font-medium" />
                ) : <p className="text-gray-900 font-medium py-1">{perfil?.nombre||'Sin nombre'}</p>}
              </div>
              <div className="flex items-center gap-3 py-1">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-0.5">Email</p>
                  <p className="text-gray-700 font-medium">{user.email}</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">Teléfono</label>
                {editando ? (
                  <input value={form.telefono} onChange={e => setForm(f => ({...f,telefono:e.target.value}))}
                    className="w-full border border-primary-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 font-medium"
                    placeholder="809-000-0000" />
                ) : (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p className="text-gray-700 font-medium">{perfil?.telefono||'Sin teléfono'}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: DIRECCIONES */}
        {tab==='direcciones' && (
          <div data-account-section="active" className="scroll-mt-20 space-y-3">

            {/* Lista de direcciones guardadas */}
            {direcciones.map(d => {
              const ETIQUETA_ICON: Record<string,string> = { Casa:'', Trabajo:'', Otro:'' }
              return (
                <div key={d.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${d.principal ? 'border-primary-300' : 'border-gray-100'}`}>
                  <div className="flex items-start gap-3 p-4">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-lg ${d.principal ? 'bg-teal-50' : 'bg-gray-100'}`}>
                      {ETIQUETA_ICON[d.etiqueta ?? 'Casa'] ?? ''}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-gray-900 text-sm">{d.etiqueta ?? 'Dirección'}</p>
                        {d.principal && <span className="text-[10px] font-bold text-primary-600 bg-teal-50 border border-primary-200 px-2 py-0.5 rounded-full">Principal</span>}
                      </div>
                      <p className="text-sm text-gray-700 mt-0.5 whitespace-pre-wrap break-words">{d.direccion_formateada || [d.direccion, d.ciudad, d.provincia, d.referencias ? `Referencia: ${d.referencias}` : ''].filter(Boolean).join(' · ')}</p>
                    </div>
                    <button onClick={() => eliminarDireccion(d.id)} className="text-gray-300 hover:text-red-500 p-1 shrink-0">
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                  {!d.principal && (
                    <div className="px-4 pb-3">
                      <button onClick={() => marcarPrincipal(d.id)}
                        className="w-full text-xs font-semibold py-1.5 rounded-lg border border-primary-200 text-primary-600 hover:bg-teal-50 transition-colors">
                         Marcar principal
                      </button>
                    </div>
                  )}
                </div>
              )
            })}

            {/* Formulario nueva dirección */}
            {showAddDir ? (
              <div className="bg-white rounded-2xl border border-primary-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <p className="font-bold text-gray-900 text-sm">Nueva dirección</p>
                  <button onClick={() => setShowAddDir(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4"/>
                  </button>
                </div>


                  <div className="p-4 space-y-3">
                    {/* Etiqueta */}
                    <div className="flex gap-2">
                      {['Casa','Trabajo','Otro'].map(e => (
                        <button key={e} onClick={() => setNewDirData(d => ({...d, etiqueta:e}))}
                          className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all ${newDirData.etiqueta===e ? 'bg-teal-500 text-white border-primary-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                          {e === 'Casa' ? '' : e === 'Trabajo' ? '' : ''} {e}
                        </button>
                      ))}
                    </div>
                    <input value={newDirData.direccion} onChange={e => setNewDirData(d => ({...d,direccion:e.target.value}))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
                      placeholder="Calle, número, sector *"/>
                    <select value={newDirData.ciudad} onChange={e => setNewDirData(d => ({...d,ciudad:e.target.value}))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 bg-white">
                      {['Santo Domingo','Santiago','La Romana','San Pedro de Macorís','Puerto Plata','Punta Cana','San Cristóbal','La Vega','Bonao','Baní','Otra ciudad'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <input value={newDirData.referencias} onChange={e => setNewDirData(d => ({...d,referencias:e.target.value}))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
                      placeholder="Referencias: portón azul, cerca del parque... (opcional)"/>

                    <div className="flex gap-2 pt-1">
                      <button onClick={agregarDireccion}
                        disabled={!newDirData.direccion.trim()}
                        className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-teal-500 text-white hover:bg-teal-600 disabled:opacity-40 transition-colors">
                        Guardar
                      </button>
                    </div>
                  </div>
              </div>
            ) : (
              <button onClick={() => setShowAddDir(true)}
                className="w-full bg-white border-2 border-dashed border-gray-200 rounded-2xl p-4 flex items-center justify-center gap-2 text-gray-400 hover:border-primary-300 hover:text-primary-500 transition-colors">
                <Plus className="w-5 h-5"/> Nueva dirección
              </button>
            )}

          </div>
        )}

        {/* TAB: SEGURIDAD ─────────────────────────────────────────────── */}
        {tab==='seguridad' && (
          <div data-account-section="active" className="scroll-mt-20 space-y-4">

            {/* ── Cambiar contraseña ── */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button onClick={() => { setShowPassSection(v => !v); setPassMsg(null) }}
                className="w-full flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                    <KeyRound className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900 text-sm">Cambiar contraseña</p>
                    <p className="text-xs text-gray-400">Actualiza tu contraseña actual</p>
                  </div>
                </div>
                <ChevronRight className={"w-4 h-4 text-gray-400 transition-transform " + (showPassSection ? 'rotate-90' : '')} />
              </button>

              {showPassSection && (
                <form onSubmit={cambiarContrasena} className="px-6 pb-5 space-y-3 border-t border-gray-50">
                  <div className="pt-4" />
                  {passMsg && (
                    <div className={"p-3 rounded-xl text-sm font-medium " + (passMsg.type==='ok' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600')}>
                      {passMsg.text}
                    </div>
                  )}
                  {[
                    { key:'actual',   label:'Contraseña actual',     ph:'••••••••' },
                    { key:'nueva',    label:'Nueva contraseña',       ph:'Mínimo 8 caracteres' },
                    { key:'confirmar',label:'Confirmar nueva contraseña', ph:'Repite la nueva' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">{field.label}</label>
                      <div className="relative">
                        <input
                          type={(showPass as any)[field.key] ? 'text' : 'password'}
                          value={(passForm as any)[field.key]}
                          onChange={e => setPassForm(f => ({...f,[field.key]:e.target.value}))}
                          required minLength={field.key==='actual'?1:8}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm"
                          placeholder={field.ph}
                        />
                        <button type="button"
                          onClick={() => setShowPass(s => ({...s,[field.key]:!(s as any)[field.key]}))}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {(showPass as any)[field.key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button type="submit" disabled={loadingPass}
                    className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 text-sm">
                    {loadingPass ? 'Verificando...' : 'Cambiar contraseña'}
                  </button>
                </form>
              )}
            </div>

            {/* ── Face ID / Huella ── */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                  <Fingerprint className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">Face ID / Huella digital</p>
                  <p className="text-xs text-gray-400 mt-0.5 mb-3">
                    Inicia sesión con biometría de tu dispositivo (iPhone, Android, Mac).
                  </p>

                  {passkeyMsg && (
                    <div className={"p-3 rounded-xl text-sm font-medium mb-3 " + (passkeyMsg.type==='ok' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600')}>
                      {passkeyMsg.text}
                    </div>
                  )}

                  {!passkeySupported ? (
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-500">
                      Tu dispositivo o navegador no soporta autenticación biométrica.
                    </div>
                  ) : passkeyRegistered ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                        <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                        <p className="text-sm font-semibold text-green-700">Biometría activada </p>
                      </div>
                      <button onClick={handleRemovePasskey}
                        className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2.5 rounded-xl text-sm transition-colors">
                        Eliminar acceso biométrico
                      </button>
                    </div>
                  ) : (
                    <button onClick={handleRegisterPasskey} disabled={loadingPasskey}
                      className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 text-sm">
                      <Fingerprint className="w-4 h-4" />
                      {loadingPasskey ? 'Registrando...' : 'Activar Face ID / Huella'}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* ── Info de sesión ── */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-xs text-gray-500 space-y-1">
              <p className="font-semibold text-gray-700 mb-2">Sesión actual</p>
              <p> {user.email}</p>
              <p> Autenticado via email/contraseña</p>
              <p> Sesión segura con HTTPS + JWT</p>
            </div>
          </div>
        )}
      </div>

      {/* Modal detalle pedido */}
      {selectedPedido && (
        <div className="fixed inset-0 z-[100] flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden overscroll-none bg-gray-50 [isolation:isolate]">
          <div className="relative z-10 flex shrink-0 items-center gap-3 border-b border-gray-100 bg-white px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
            <button onClick={() => setSelectedPedido(null)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <p className="font-bold text-gray-900">{"Pedido #"+String(selectedPedido.numero_orden || selectedPedido.id).slice(-6).toUpperCase()}</p>
              <p className="text-xs text-gray-400">{new Date(selectedPedido.created_at || selectedPedido.fecha).toLocaleDateString('es-DO',{day:'numeric',month:'long',year:'numeric'})}</p>
            </div>
            <span className={"ml-auto px-3 py-1 rounded-full text-xs font-bold " + (ESTADO[selectedPedido.estado]||'bg-gray-50 text-gray-600')}>
              {selectedPedido.estado}
            </span>
          </div>
          <div className="min-h-0 flex-1 touch-pan-y space-y-4 overflow-y-auto overscroll-contain p-4 pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-50 flex items-center gap-2">
                <Package className="w-4 h-4 text-primary-600" />
                <p className="font-bold text-gray-900 text-sm">Productos</p>
              </div>
              <div className="p-4 space-y-3">
                {loadingPedido ? (
                  <div className="flex justify-center py-4">
                    <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : itemsPedido.length===0 ? (
                  <p className="text-gray-400 text-sm text-center py-2">Sin detalles disponibles</p>
                ) : itemsPedido.map(item => {
                  const specs = []
                  if (item.ojo)         specs.push({label:'Ojo',   val:item.ojo})
                  if (item.sph!=null)   specs.push({label:'SPH',   val:item.sph>0?'+'+item.sph:String(item.sph)})
                  if (item.cyl!=null)   specs.push({label:'CYL',   val:String(item.cyl)})
                  if (item.axis!=null)  specs.push({label:'AXIS',  val:String(item.axis).padStart(3,'0')+'°'})
                  if (item.add_power)   specs.push({label:'ADD',   val:item.add_power})
                  if (item.color)       specs.push({label:'Color', val:item.color})
                  if (item.size)        specs.push({label:'Tamaño',val:item.size})
                  return (
                    <div key={item.id} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3">
                      {(() => { const productHref = item.product?.slug || item.product?.id || item.product_id ? `/producto/${item.product?.slug || item.product?.id || item.product_id}` : null; const image = <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-slate-50">{item.product?.imagen_url ? <img src={item.product.imagen_url} alt={item.nombre || item.product?.nombre || 'Producto'} className="h-full w-full object-contain p-1"/> : <Package className="h-6 w-6 text-slate-300"/>}</div>; return productHref ? <Link href={productHref} aria-label={`Ver ${item.nombre || item.product?.nombre || 'producto'}`} className="shrink-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">{image}</Link> : image })()}
                      <div className="min-w-0 flex-1">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        {(() => { const productHref = item.product?.slug || item.product?.id || item.product_id ? `/producto/${item.product?.slug || item.product?.id || item.product_id}` : null; const productName = item.nombre || item.product?.nombre || 'Producto'; return productHref ? <Link href={productHref} className="font-semibold text-gray-900 text-sm hover:text-primary-600 hover:underline">{productName}</Link> : <p className="font-semibold text-gray-900 text-sm">{productName}</p> })()}
                        <p className="font-bold text-gray-900 text-sm whitespace-nowrap">RD${(item.subtotal??item.precio*item.cantidad).toLocaleString()}</p>
                      </div>
                      {specs.length>0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {specs.map(s => (
                            <span key={s.label} className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2 py-0.5 text-xs">
                              <span className="text-gray-400">{s.label}:</span>
                              <span className="font-semibold text-gray-700">{s.val}</span>
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-gray-400">Cantidad: {item.cantidad}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="px-4 py-3 border-t border-gray-50 flex justify-between">
                <p className="font-bold text-gray-900">Total</p>
                <p className="font-black text-primary-600 text-lg">RD${(selectedPedido.total||0).toLocaleString()}</p>
              </div>
            </div>
            {(() => {
              // Para pedidos pagados, el plazo comercial empieza en la fecha real del pago.
              // Si aún no está pagado, conservar la fecha de creación como referencia.
              const fechaPedido = selectedPedido.pagado_en || selectedPedido.created_at || selectedPedido.fecha
              const items = itemsPedido || []
              const tipos = items.map((item: any) => {
                const nombre = String(item.nombre || '').toLowerCase()
                const tipoReal = String(item.products?.tipo ?? item.product?.tipo ?? item.tipo ?? '').toLowerCase()
                if (tipoReal) return tipoReal
                if (Number(item.cyl || 0) !== 0 || /t[oó]ric|astigmat|\bxr\b/.test(nombre)) return 'torico'
                if (item.add_power || /multifocal|progressive/.test(nombre)) return 'multifocal'
                if (/color|colors|colores/.test(nombre)) return 'color'
                if (/soluci[oó]n|solution|opti-free|renu|multiprop[oó]sito/.test(nombre)) return 'solucion'
                if (/gota|drops|refresh|systane|prolub|manzanilla/.test(nombre)) return 'gota'
                return 'esferico'
              })
              const prioridad: Record<string, number> = { torico: 45, multifocal_torico: 45, multifocal: 5, esferico: 3, color: 1, solucion: 1, gota: 1 }
              const tipoLargo = tipos.reduce((peor, tipo) => (prioridad[tipo] ?? 7) > (prioridad[peor] ?? 0) ? tipo : peor, '')
              if (!fechaPedido || !tipoLargo) return null
              const nombreProducto = String(items.find((item: any) => String(item.products?.tipo ?? item.product?.tipo ?? item.tipo ?? '') === tipoLargo)?.nombre ?? items[0]?.nombre ?? '')
              const rango = getRangoEntregaDesdeFecha(fechaPedido, tipoLargo, null, nombreProducto)
              return <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-700 mb-1">Fecha de entrega</p>
                <p className="text-lg font-bold text-slate-900">{rango.texto}</p>
                
              </div>
            })()}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-primary-600" />
                <p className="font-bold text-gray-900 text-sm">Dirección de envío</p>
              </div>
              <p className="text-gray-700 font-medium">{selectedPedido.direccion_texto||'Sin dirección registrada'}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard className="w-4 h-4 text-primary-600" />
                <p className="font-bold text-gray-900 text-sm">Información de pago</p>
              </div>
              <div className="grid grid-cols-1 gap-3 text-sm">
                <div>
                  <p className="text-xs text-gray-400">Estado</p>
                  <p className={"font-semibold mt-0.5 capitalize "+(selectedPedido.pago_estado==='pagado'?'text-green-600':'text-amber-600')}>
                    {selectedPedido.pago_estado||'pendiente'}
                  </p>
                </div>
              </div>
            </div>
            {/* Seguimiento visual del pedido */}
            {historialPedido.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="mb-5">
                  <p className="font-bold text-gray-900 text-base">Seguimiento de tu pedido</p>
                  <p className="text-sm text-gray-500 mt-1">Te mostramos cada etapa de tu pedido y su progreso.</p>
                </div>
                {(() => {
                  const etapas = [
                    { estado: 'confirmado', label: 'Pedido confirmado', detail: 'Recibimos tu pedido' },
                    { estado: 'pago_aprobado', label: 'Pago aprobado', detail: 'Tu pago fue validado' },
                    { estado: 'preparando', label: 'Preparando pedido', detail: 'Estamos preparando tus productos' },
                    { estado: 'fabricante', label: 'En proceso especial', detail: 'Tu producto está en preparación especial' },
                    { estado: 'transito', label: 'En tránsito', detail: 'Tu pedido va camino a su destino' },
                    { estado: 'entregado', label: 'Entregado', detail: 'Tu pedido llegó a su destino' },
                  ]
                  const rank: Record<string, number> = {
                    recibido: 0, confirmado: 0, pendiente: 0,
                    pago_aprobado: 1, preparando: 2, fabricante: 3,
                    enviado: 4, transito: 4, entregado: 5,
                  }
                  const eventos: Record<string, any> = {}
                  let maxRank = -1
                  let cancelado: any = null
                  for (const evento of historialPedido) {
                    if (evento.estado === 'cancelado') { cancelado = evento; break }
                    const value = rank[evento.estado]
                    if (value === undefined || value <= maxRank) continue
                    maxRank = value
                    const key = value === 0 ? 'confirmado' : value === 4 ? 'transito' : evento.estado
                    eventos[key] = evento
                  }
                  if (maxRank < 0 && selectedPedido.estado) maxRank = rank[selectedPedido.estado] ?? -1
                  const fecha = (evento: any) => evento?.created_at
                    ? new Date(evento.created_at).toLocaleDateString('es-DO', { day:'numeric', month:'short', year:'numeric' }) + ' · ' +
                      new Date(evento.created_at).toLocaleTimeString('es-DO', { hour:'2-digit', minute:'2-digit' })
                    : ''
                  if (cancelado) return (
                    <div className="rounded-xl border border-red-100 bg-red-50 p-4 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0"><X className="w-5 h-5" /></div>
                      <div>
                        <p className="font-bold text-red-700">Pedido cancelado</p>
                        <p className="text-sm text-red-600 mt-0.5">{fecha(cancelado)}</p>
                      </div>
                    </div>
                  )
                  return (
                    <>
                      <div className="relative">
                        <div className="absolute left-[15px] top-4 bottom-5 w-0.5 bg-gray-200" />
                        <div className="space-y-5">
                          {etapas.map((etapa, index) => {
                            const done = index <= maxRank
                            const current = index === maxRank && maxRank < 5
                            const evento = eventos[etapa.estado] || (etapa.estado === 'transito' ? eventos.enviado : null)
                            return (
                              <div key={etapa.estado} className="relative flex items-start gap-4">
                                <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 ${done ? 'bg-green-600 border-green-600 text-white' : current ? 'bg-teal-50 border-teal-500 text-teal-700' : 'bg-white border-gray-200 text-gray-300'}`}>
                                  {done ? <Check className="w-4 h-4 stroke-[3]" /> : <span className="w-2 h-2 rounded-full bg-current" />}
                                </div>
                                <div className="min-w-0 flex-1 pb-0.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <p className={`text-sm font-bold ${done ? 'text-gray-900' : 'text-gray-400'}`}>{etapa.label}</p>
                                    {current && <span className="rounded-full bg-teal-50 text-teal-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">En curso</span>}
                                  </div>
                                  <p className={`text-xs mt-0.5 ${done ? 'text-gray-500' : 'text-gray-400'}`}>{etapa.detail}</p>
                                  {evento && <p className="text-xs text-gray-400 mt-1">{fecha(evento)}</p>}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                      {maxRank === 5 && (
                        <div className="mt-6 rounded-2xl bg-green-50 border border-green-100 px-4 py-4 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center shrink-0"><Package className="w-5 h-5" /></div>
                          <div>
                            <p className="font-bold text-green-700 text-sm">Tu pedido ha sido entregado</p>
                            <p className="text-xs text-green-700/80 mt-0.5">Gracias por confiar en ContactGo.</p>
                          </div>
                        </div>
                      )}
                    </>
                  )
                })()}
              </div>
            )}
            <a href={"https://wa.me/18096942268?text=Hola%2C%20tengo%20una%20consulta%20sobre%20mi%20pedido%20%23"+selectedPedido.id.slice(-6).toUpperCase()}
              target="_blank"
              className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-2xl font-semibold text-sm transition-colors">
              <WhatsAppIcon className="w-4 h-4" />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      )}
    
    <Footer /></div>
  )
}
