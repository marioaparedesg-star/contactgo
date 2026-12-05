import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { requireAdmin } from '@/lib/admin-guard'

function getSb() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

// ── Marcas conocidas y sus productos canónicos ────────────────────────────
const BRAND_MAP: Record<string, { marca: string; tipo_default: string }> = {
  'acuvue':          { marca: 'ACUVUE',          tipo_default: 'esferico' },
  'acuvue oasys':    { marca: 'ACUVUE',          tipo_default: 'esferico' },
  'air optix colors':{ marca: 'AIR OPTIX',       tipo_default: 'color'    },
  'air optix':       { marca: 'AIR OPTIX',       tipo_default: 'esferico' },
  'biofinity':       { marca: 'Biofinity',       tipo_default: 'esferico' },
  'dailies':         { marca: 'Alcon',           tipo_default: 'esferico' },
  'proclear':        { marca: 'CooperVision',    tipo_default: 'esferico' },
  'clariti':         { marca: 'clariti',         tipo_default: 'esferico' },
  'freshlook':       { marca: 'Alcon',           tipo_default: 'color'    },
  'bausch':          { marca: 'Bausch+Lomb',     tipo_default: 'esferico' },
  'ultra':           { marca: 'Bausch+Lomb',     tipo_default: 'esferico' },
  'renu':            { marca: 'ReNu',            tipo_default: 'solucion' },
  'opti-free':       { marca: 'Alcon',           tipo_default: 'solucion' },
  'systane':         { marca: 'Alcon',           tipo_default: 'gota'     },
  'refresh':         { marca: 'Allergan',        tipo_default: 'gota'     },
}

// ── Detectar tipo por campos clínicos ─────────────────────────────────────
function detectTipo(parsed: ParsedScan): string {
  const raw = parsed.raw.toUpperCase()
  if (parsed.color !== null || /\\b(FRESHLOOK|AIR OPTIX COLORS|COLOR(?:ED)? LENSES?)\\b/.test(raw)) return 'color'
  if (parsed.cyl !== null || parsed.axis !== null) return 'torico'
  if (parsed.add_power !== null)                   return 'multifocal'
  if (parsed.sph !== null)                         return 'esferico'
  return 'solucion'
}

interface ParsedScan {
  nombre_detectado: string | null
  marca: string | null
  tipo: string
  sph: number | null
  cyl: number | null
  axis: number | null
  add_power: string | null
  color: string | null
  bc: number | null
  dia: number | null
  lot: string | null
  expiry: string | null   // ISO date
  raw: string
}

// ── Parser de texto de caja/blíster ───────────────────────────────────────
function parseScanText(text: string): ParsedScan {
  const lines = text.toUpperCase().split(/[\n\r,;]+/).map(l => l.trim()).filter(Boolean)
  const full  = text.toUpperCase()

  const result: ParsedScan = {
    nombre_detectado: null, marca: null, tipo: 'esferico',
    sph: null, cyl: null, axis: null, add_power: null,
    color: null, bc: null, dia: null, lot: null, expiry: null,
    raw: text,
  }

  // Detectar marca/producto en primera línea o full text
  // Priorizar nombres específicos: "Acuvue Oasys" antes que "Acuvue".
  for (const [key, val] of Object.entries(BRAND_MAP).sort(([a], [b]) => b.length - a.length)) {
    if (full.includes(key.toUpperCase())) {
      result.marca             = val.marca
      result.nombre_detectado  = key.split(' ').map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ')
      break
    }
  }

  const knownColors = [
    'Caribbean Aqua', 'Brilliant Blue', 'Gemstone Green', 'True Sapphire',
    'Sterling Gray', 'Pure Hazel', 'Amethyst', 'Turquoise', 'Caramel',
    'Avellana', 'Honey', 'Brown', 'Green', 'Gray', 'Blue', 'Azul', 'Gris', 'Verde',
  ]
  const detectedColor = knownColors.sort((a, b) => b.length - a.length)
    .find(color => full.includes(color.toUpperCase()))
  if (detectedColor) result.color = detectedColor

  for (const line of lines) {
    // SPH: D -6.50 | SPH -6.50 | PWR -6.50 | POWER -6.50
    const sphMatch = line.match(/(?:^D\b|SPH|PWR|POWER|DIOPTER)\s*([+-]?\d+\.?\d*)/i)
      ?? line.match(/^([+-]?\d+\.\d{2})$/) // standalone number like "-6.50"
    if (sphMatch && result.sph === null) {
      result.sph = parseFloat(sphMatch[1])
    }

    // CYL: CYL -1.75 | CYLINDER -1.75
    const cylMatch = line.match(/(?:CYL|CYLINDER)\s*([+-]?\d+\.?\d*)/i)
    if (cylMatch) result.cyl = parseFloat(cylMatch[1])

    // AXIS: AXIS 180 | AX 090
    const axisMatch = line.match(/(?:AXIS|AX)\s*(\d{1,3})/i)
    if (axisMatch) result.axis = parseInt(axisMatch[1])

    // ADD: ADD LOW | ADD MED | ADD HIGH | ADD +2.00
    const addMatch = line.match(/ADD\s*(LOW|MED|MEDIUM|HIGH|[+-]?\d+\.?\d*)/i)
    if (addMatch) result.add_power = addMatch[1].toUpperCase()

    // BC: BC 8.4 | BASE CURVE 8.4
    const bcMatch = line.match(/(?:BC|BASE\s*CURVE|B\.C\.)\s*(\d+\.?\d*)/i)
    if (bcMatch) result.bc = parseFloat(bcMatch[1])

    // DIA: DIA 14.0 | DIAMETER 14.0
    const diaMatch = line.match(/(?:DIA|DIAMETER|D\.I\.A\.)\s*(\d+\.?\d*)/i)
    if (diaMatch) result.dia = parseFloat(diaMatch[1])

    // LOT: LOT B019J6X2BR | LOT# ABC123 | LOTE ABC123
    const lotMatch = line.match(/(?:LOT[#:]?\s*|LOTE[#:]?\s*)([A-Z0-9]{4,20})/i)
    if (lotMatch) result.lot = lotMatch[1].toUpperCase()

    // EXPIRY: EXP 2031-02-01 | EXP 2031/02 | USE BY 02/2031
    const expMatch = line.match(/(?:EXP(?:IRY)?|EXP\.|USE\s*BY|CADUCIDAD)[:\s]*(\d{4}[-/]\d{2}[-/]?\d{0,2}|\d{2}[-/]\d{4})/i)
    if (expMatch) {
      let raw = expMatch[1].replace(/\//g, '-')
      // Normalize to ISO YYYY-MM-DD
      if (/^\d{4}-\d{2}$/.test(raw)) raw = `${raw}-01`
      if (/^\d{2}-\d{4}$/.test(raw)) {
        const [mm, yyyy] = raw.split('-')
        raw = `${yyyy}-${mm}-01`
      }
      result.expiry = raw
    }
  }

  result.tipo = detectTipo(result)
  return result
}

// ── POST /api/admin/scanner ───────────────────────────────────────────────
export async function POST(req: NextRequest) {
  const guard = await requireAdmin()
  if (!guard.ok) return (guard as any).response

  const { action, ...body } = await req.json()
  const sb = getSb()

  // ── action: parse — solo parsear, sin escribir ──────────────────────────
  if (action === 'parse') {
    const { text } = body
    if (!text) return NextResponse.json({ error: 'text requerido' }, { status: 400 })
    const parsed = parseScanText(text)

    // Buscar producto existente
    let product = null
    if (parsed.marca) {
      const { data } = await sb.from('products')
        .select('id,nombre,tipo,marca,stock,slug,imagen_url')
        .ilike('marca', `%${parsed.marca}%`)
        .eq('activo', true)
        .limit(5)
      if (data?.length) {
        // Match más preciso si hay nombre detectado
        product = parsed.nombre_detectado
          ? data.find(p => p.nombre.toLowerCase().includes(parsed.nombre_detectado!.toLowerCase())) ?? data[0]
          : data[0]
      }
    }

    // Buscar variante existente si tenemos producto y sph
    let variant = null
    if (product && parsed.sph !== null) {
      let variantQuery = sb.from('product_inventory')
        .select('id,sph,cyl,axis,stock')
        .eq('product_id', product.id)
        .eq('sph', parsed.sph)

      // .is() necesita siempre el nombre de la columna; el código anterior
      // enviaba null como columna cuando el escáner detectaba CYL.
      variantQuery = parsed.cyl !== null
        ? variantQuery.eq('cyl', parsed.cyl)
        : variantQuery.is('cyl', null)
      variantQuery = parsed.axis !== null
        ? variantQuery.eq('axis', parsed.axis)
        : variantQuery.is('axis', null)
      variantQuery = parsed.add_power !== null
        ? variantQuery.eq('add_power', parsed.add_power)
        : variantQuery.is('add_power', null)
      variantQuery = parsed.color !== null
        ? variantQuery.eq('color', parsed.color)
        : variantQuery.is('color', null)

      const { data: vars, error: variantError } = await variantQuery.limit(1)
      if (variantError) {
        console.error('[admin/scanner] Error buscando variante:', variantError.message)
        return NextResponse.json({ error: 'No se pudo verificar la variante de inventario' }, { status: 500 })
      }
      variant = vars?.[0] ?? null
    }

    return NextResponse.json({ parsed, product, variant })
  }

  // ── action: commit — guardar en DB ──────────────────────────────────────
  if (action === 'commit') {
    const { product_id, parsed, cantidad = 1, lot, expiry, create_product } = body
    const qty = Number(cantidad)

    if (!parsed || typeof parsed !== 'object') {
      return NextResponse.json({ error: 'Datos del escaneo inválidos' }, { status: 400 })
    }
    if (!Number.isSafeInteger(qty) || qty < 1 || qty > 10000) {
      return NextResponse.json({ error: 'La cantidad debe ser un entero entre 1 y 10,000' }, { status: 400 })
    }
    if (Boolean(lot) !== Boolean(expiry)) {
      return NextResponse.json({ error: 'Lote y fecha de vencimiento deben enviarse juntos' }, { status: 400 })
    }
    if (expiry && (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(expiry)) || Number.isNaN(Date.parse(String(expiry))))) {
      return NextResponse.json({ error: 'Fecha de vencimiento inválida' }, { status: 400 })
    }
    if (!product_id && (!create_product || !String(create_product.nombre ?? '').trim())) {
      return NextResponse.json({ error: 'product_id o nombre de producto requerido' }, { status: 400 })
    }

    const hasSph = parsed.sph !== null && parsed.sph !== undefined
    if (hasSph && !Number.isFinite(Number(parsed.sph))) {
      return NextResponse.json({ error: 'La graduación SPH no es válida' }, { status: 400 })
    }

    let pid = product_id

    // Crear producto si no existe
    if (!pid && create_product) {
      const { data: newP, error: pErr } = await sb.from('products').insert({
        nombre:       create_product.nombre,
        marca:        create_product.marca ?? parsed.marca ?? 'Desconocido',
        tipo:         parsed.tipo,
        precio:       create_product.precio ?? 0,
        stock:        0,
        activo:       true,
        curva_base:   parsed.bc?.toString() ?? null,
        diametro:     parsed.dia?.toString() ?? null,
        slug:         create_product.slug ?? create_product.nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      }).select('id').single()
      if (pErr || !newP) return NextResponse.json({ error: 'Error creando producto', detail: pErr?.message }, { status: 500 })
      pid = newP.id
    }

    // Las lentes graduadas usan inventario por variante; soluciones y gotas
    // actualizan el stock del producto directamente.
    let inventoryId: string | null = null
    let stockAnterior = 0
    let stockNuevo = qty
    let esNuevo = false

    if (hasSph) {
      const { data: upsertResult, error: uErr } = await sb.rpc('upsert_inventory_stock', {
        p_product_id: pid,
        p_sph: Number(parsed.sph),
        p_cyl: parsed.cyl ?? null,
        p_axis: parsed.axis ?? null,
        p_add_power: parsed.add_power ?? null,
        p_color: parsed.color ?? null,
        p_bc: parsed.bc ?? null,
        p_dia: parsed.dia ?? null,
        p_cantidad: qty,
      })

      if (uErr) {
        if (!product_id && pid) await sb.from('products').delete().eq('id', pid)
        console.error('[admin/scanner] Error actualizando variante:', uErr.message)
        return NextResponse.json({ error: 'Error actualizando stock', detail: uErr.message }, { status: 500 })
      }

      const inv = Array.isArray(upsertResult) ? upsertResult[0] : upsertResult
      inventoryId = inv?.inventory_id ?? null
      stockAnterior = Number(inv?.stock_anterior ?? 0)
      stockNuevo = Number(inv?.stock_nuevo ?? qty)
      esNuevo = Boolean(inv?.es_nuevo)
    } else {
      const { data: productStockResult, error: stockError } = await sb.rpc('increment_product_stock', {
        p_product_id: pid,
        p_cantidad: qty,
      })
      if (stockError) {
        if (!product_id && pid) await sb.from('products').delete().eq('id', pid)
        console.error('[admin/scanner] Error actualizando stock de producto:', stockError.message)
        return NextResponse.json({ error: 'Error actualizando stock del producto', detail: stockError.message }, { status: 500 })
      }
      const stock = Array.isArray(productStockResult) ? productStockResult[0] : productStockResult
      stockAnterior = Number(stock?.stock_anterior ?? 0)
      stockNuevo = Number(stock?.stock_nuevo ?? qty)
      esNuevo = stockAnterior === 0
    }

    // Registrar lote si se proporcionó. inventory_id puede ser null para
    // soluciones/gotas: inventory_lots también admite product_id directo.
    let lot_id = null
    let lotWarning: string | null = null
    if (lot && expiry) {
      const { data: lotData, error: lotError } = await sb.from('inventory_lots').insert({
        inventory_id: inventoryId,
        product_id: pid,
        lot_number: String(lot).trim().toUpperCase(),
        expiry_date: expiry,
        cantidad: qty,
      }).select('id').single()
      if (lotError) {
        console.error('[admin/scanner] Stock actualizado, pero falló el lote:', lotError.message)
        lotWarning = 'El stock se actualizó, pero no se pudo registrar el lote.'
      } else {
        lot_id = lotData?.id ?? null
      }
    }

    // Log del escaneo
    const { error: scanLogError } = await sb.from('scan_log').insert({
      product_id:   pid,
      inventory_id: inventoryId,
      lot_id,
      raw_input:    String(parsed.raw ?? ''),
      parsed_data:  parsed,
      cantidad:     qty,
      accion:       'entrada',
      resultado:    !product_id && create_product ? 'nuevo_producto' : 'ok',
    })
    if (scanLogError) console.error('[admin/scanner] No se pudo guardar scan_log:', scanLogError.message)

    const warnings = [lotWarning, scanLogError ? 'No se pudo guardar el historial del escaneo.' : null].filter(Boolean)
    return NextResponse.json({
      ok: true,
      inventory_id: inventoryId,
      stock_anterior: stockAnterior,
      stock_nuevo: stockNuevo,
      es_nuevo: esNuevo,
      lot_id,
      warnings,
    })
  }

  return NextResponse.json({ error: 'action inválida' }, { status: 400 })
}
