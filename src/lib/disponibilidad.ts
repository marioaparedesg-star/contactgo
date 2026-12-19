// Disponibilidad temporal por cierre de laboratorios (20 dic al 9 ene, hora RD).
// Regla pedida por el dueño: en ese periodo solo se venden tóricos de Alcon, CooperVision y Bausch+Lomb.
// Se aplica en el servidor (al guardar artículos del pedido) y en la ficha del producto.
export const CIERRE_DESDE = '2026-12-20'
export const CIERRE_HASTA = '2027-01-09'

export function fechaRD(d: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santo_Domingo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}

export function enCierre(d: Date = new Date()): boolean {
  const f = fechaRD(d)
  return f >= CIERRE_DESDE && f <= CIERRE_HASTA
}

type P = { nombre?: string | null; marca?: string | null; tipo?: string | null }
type G = { sph_od?: number | string | null; sph_oi?: number | string | null }

const esGraduada = (g?: G) => {
  const v = (x: unknown) => x !== null && x !== undefined && x !== '' && Number(x) !== 0
  return !!g && (v(g.sph_od) || v(g.sph_oi))
}

// true si el producto/variante NO se puede vender en este momento
export function bloqueadoEnCierre(p: P, g?: G, d: Date = new Date()): boolean {
  if (!enCierre(d)) return false
  const nombre = (p.nombre ?? '').toUpperCase()
  const marca = (p.marca ?? '').toUpperCase()
  const tipo = (p.tipo ?? '').toLowerCase()
  // AIR OPTIX COLORS: con graduación no se vende en el cierre
  if (nombre.includes('AIR OPTIX') && nombre.includes('COLORS')) return esGraduada(g)
  // Alcon y CooperVision: esféricos y multifocales no se venden; tóricos sí
  const esAlconOCooper = marca.includes('ALCON') || marca.includes('COOPER') || marca.includes('BAUSCH')
  const esTorico = tipo === 'torico' || /tor(i|ic)/i.test(p.nombre ?? '')
  if (esAlconOCooper && (tipo === 'esferico' || tipo === 'multifocal') && !esTorico) return true
  // PRECISION1 es esférico de Alcon (cubierto arriba por marca/tipo); por si la marca no viene en la base:
  if (nombre.includes('PRECISION1')) return true
  return false
}
