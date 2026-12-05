// ╔══════════════════════════════════════════════════════════════╗
// ║ PRECIOS DEL CATÁLOGO ACTIVO — referencia para contenido SEO ║
// ║ Los precios públicos se validan contra Supabase antes de publicar. ║
// ╚══════════════════════════════════════════════════════════════╝

export const PRECIOS_BLOG = {
  // ── ESFÉRICOS ─────────────────────────────────────────────────
  "ACUVUE_OASYS":        3500,
  "1DAY_MOIST":          3350,
  "AIR_OPTIX_HG":        3700,
  "AVAIRA_VITALITY":     3350,
  "BL_ULTRA":            3750,
  "BIOFINITY":           3650,
  "BIOFINITY_XR":        4200,
  "CLARITI_1DAY":        3255,
  "PRECISION1":          3390,
  // ── TÓRICOS ───────────────────────────────────────────────────
  "ACUVUE_OASYS_ASTIG":  6250,
  "1DAY_MOIST_ASTIG":    5800,
  "AIR_OPTIX_HG_TORIC":  6250,
  "AVAIRA_VITALITY_TOR": 4200,
  "BL_ULTRA_ASTIG":      4500,
  "BIOFINITY_TORIC":     4800,
  "BIOFINITY_XR_TORIC":  9400,
  "CLARITI_1DAY_TORIC":  4250,
  // ── MULTIFOCALES ──────────────────────────────────────────────
  "ACUVUE_OASYS_MULTI":  5900,
  "AIR_OPTIX_HG_MULTI":  6500,
  "BL_ULTRA_PRESBY":     4750,
  "BIOFINITY_MULTI":     5900,
  "CLARITI_1DAY_MULTI":  4450,
  "PROCLEAR_MULTI_TOR":  12000,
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
