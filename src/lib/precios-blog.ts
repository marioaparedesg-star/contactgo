// ╔══════════════════════════════════════════════════════════════╗
// ║  PRECIOS CENTRALIZADOS — Fuente única de verdad del blog    ║
// ║  Se generan en build time desde Supabase (revalidate=86400) ║
// ║  Para actualizar: cambiar en Supabase → re-deploy           ║
// ╚══════════════════════════════════════════════════════════════╝

export const PRECIOS_BLOG = {
  // ── ESFÉRICOS ─────────────────────────────────────────────────
  "ACUVUE_OASYS":        3875,
  "ACUVUE_2":            3600,
  "1DAY_MOIST":          3875,
  "AIR_OPTIX_HG":        3700,
  "AVAIRA_VITALITY":     3350,
  "BL_ULTRA":            3750,
  "BIOFINITY":           3650,
  "BIOFINITY_XR":        4200,
  "BIOTRUE_ONEDAY":      3500,
  "CLARITI_1DAY":        3255,
  "PROCLEAR_SPHERE":     3400,
  // ── TÓRICOS ───────────────────────────────────────────────────
  "ACUVUE_OASYS_ASTIG":  6250,
  "1DAY_MOIST_ASTIG":    5800,
  "AVAIRA_VITALITY_TOR": 4875,
  "BL_ULTRA_ASTIG":      4500,
  "BIOFINITY_TORIC":     4800,
  "BIOFINITY_XR_TORIC":  12000,
  "CLARITI_1DAY_TORIC":  4250,
  // ── MULTIFOCALES ──────────────────────────────────────────────
  "ACUVUE_OASYS_MULTI":  5900,
  "AIR_OPTIX_HG_MULTI":  6500,
  "BL_ULTRA_PRESBY":     4750,
  "BIOFINITY_MULTI":     5900,
  "CLARITI_1DAY_MULTI":  4450,
  "PROCLEAR_MULTI":      7250,
  "PROCLEAR_MULTI_XR":   12550,
  "PROCLEAR_MULTI_TOR":  12000,
  // ── COLOR ─────────────────────────────────────────────────────
  "AIR_OPTIX_COLORS":    1990,
  "LUNARE":              2300,
  // ── SOLUCIONES ────────────────────────────────────────────────
  "OPTI_FREE_90ML":      650,
  "OPTI_FREE_300ML":     1450,
  "DREAM_EYE_80ML":      650,
  "PROLUB_60ML":         900,
} as const

// Helper para formatear precio
export function formatPrecio(precio: number): string {
  return `RD$${precio.toLocaleString('es-DO')}`
}

// Tipos
export type ProductoPrecio = keyof typeof PRECIOS_BLOG
