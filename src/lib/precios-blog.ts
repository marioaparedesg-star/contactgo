// ╔══════════════════════════════════════════════════════════════╗
// ║ PRECIOS DEL CATÁLOGO ACTIVO — referencia para contenido SEO ║
// ║ Fuente de verdad: public.products (productos activos).       ║
// ║ Actualizar estos valores únicamente al cambiar el catálogo.  ║
// ╚══════════════════════════════════════════════════════════════╝

export const PRECIOS_BLOG = {
  // ── ESFÉRICOS ─────────────────────────────────────────────────
  "ACUVUE_OASYS":        3500,
  "1DAY_MOIST":          3500,
  "AIR_OPTIX_HG":        3818,
  "AVAIRA_VITALITY":     3350,
  "BL_ULTRA":            3750,
  "BIOFINITY":           3650,
  "BIOFINITY_XR":        4261,
  "CLARITI_1DAY":        3418,
  "PRECISION1":          3390,
  // ── TÓRICOS ───────────────────────────────────────────────────
  "ACUVUE_OASYS_ASTIG":  6505,
  "1DAY_MOIST_ASTIG":    6505,
  "AIR_OPTIX_HG_TORIC":  6788,
  "AVAIRA_VITALITY_TOR": 4326,
  "BL_ULTRA_ASTIG":      4500,
  "BIOFINITY_TORIC":     4871,
  "BIOFINITY_XR_TORIC":  9400,
  "CLARITI_1DAY_TORIC":  4250,
  // ── MULTIFOCALES ──────────────────────────────────────────────
  "ACUVUE_OASYS_MULTI":  5900,
  "AIR_OPTIX_HG_MULTI":  6882,
  "BL_ULTRA_PRESBY":     4750,
  "BIOFINITY_MULTI":     6125,
  "CLARITI_1DAY_MULTI":  4450,
  "PROCLEAR_MULTI_TOR":  12213,
  // ── COLOR ─────────────────────────────────────────────────────
  "AIR_OPTIX_COLORS":    1990,
  // ── SOLUCIONES ────────────────────────────────────────────────
  "OPTI_FREE_90ML":      650,
  "DREAM_EYE_80ML":      650,
  "PROLUB_60ML":         900,
  "SPR_FOAM":            1200,
} as const

export function formatPrecio(precio: number): string {
  return `RD$${precio.toLocaleString('es-DO')}`
}

export type ProductoPrecio = keyof typeof PRECIOS_BLOG
