/**
 * FUENTE ÚNICA DE VERDAD — Plazos y fechas estimadas de ContactGo.
 * Zona comercial: República Dominicana. Corte: 15:00 (America/Santo_Domingo).
 *
 * Reglas:
 * - Color: siguiente día laborable desde el inicio de procesamiento.
 * - Esféricos: 24–48 horas en Santo Domingo y 24–72 horas en el interior.
 * - Multifocales: 1–5 días laborables desde el inicio de procesamiento.
 * - Tóricos: 25–45 días calendario desde el inicio de procesamiento.
 * - Soluciones/gotas: 1 día laborable.
 *
 * Los sábados, domingos y feriados dominicanos no cuentan como días de reparto.
 */

export interface EntregaInfo {
  etiqueta: string
  detalle: string
  dias_min: number
  dias_max: number
  especial: boolean
  icono: string
}

const T_24H: EntregaInfo = {
  etiqueta: '1 día laborable',
  detalle: 'Entrega estimada de 1 día laborable.',
  dias_min: 1, dias_max: 1, especial: false, icono: '📦',
}
const T_COLOR: EntregaInfo = {
  etiqueta: 'Siguiente día laborable',
  detalle: 'Entrega estimada para el siguiente día laborable.',
  dias_min: 1, dias_max: 1, especial: false, icono: '📦',
}
const T_24_72H: EntregaInfo = {
  etiqueta: 'Esféricos: 24–48 h en Santo Domingo · 24–72 h en el interior',
  detalle: 'Entrega estimada: 24 a 48 horas en Santo Domingo y 24 a 72 horas en el interior. El plazo comienza según el horario de corte y los días laborables.',
  dias_min: 1, dias_max: 3, especial: false, icono: '📦',
}
const T_MULTIFOCAL: EntregaInfo = {
  etiqueta: '1 a 5 días laborables',
  detalle: 'Entrega estimada de 1 a 5 días laborables.',
  dias_min: 1, dias_max: 5, especial: true, icono: '📦',
}
const T_TORICO: EntregaInfo = {
  etiqueta: 'Bajo pedido · 25 a 45 días calendario',
  detalle: 'Bajo pedido · 25 a 45 días calendario.',
  dias_min: 25, dias_max: 45, especial: true, icono: '⏱️',
}

export function getEntrega(tipo: string, nombre = '', _sph?: string | number | null): EntregaInfo {
  if (tipo === 'multifocal_torico') return T_TORICO
  if (tipo === 'multifocal' && /toric|tórico|torico/i.test(nombre)) return T_TORICO
  if (tipo === 'torico') return T_TORICO
  if (tipo === 'multifocal') return T_MULTIFOCAL
  if (tipo === 'color') return T_COLOR
  if (tipo === 'esferico') return T_24_72H
  if (tipo === 'solucion' || tipo === 'gota') return T_24H
  return {
    etiqueta: 'Consultar disponibilidad',
    detalle: 'Consultar tiempo de entrega.',
    dias_min: 1, dias_max: 7, especial: false, icono: '📦',
  }
}

const ZONA_HORARIA = 'America/Santo_Domingo'
const DIAS_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

function partesFechaDR(fecha: Date) {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONA_HORARIA, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(fecha)
  const valor = (tipo: string) => Number(partes.find(p => p.type === tipo)?.value ?? 0)
  return { year: valor('year'), month: valor('month'), day: valor('day'), hour: valor('hour'), minute: valor('minute') }
}
function fechaCalendario(year: number, month: number, day: number): Date {
  return new Date(Date.UTC(year, month - 1, day))
}
function isoFecha(fecha: Date): string {
  return `${fecha.getUTCFullYear()}-${String(fecha.getUTCMonth() + 1).padStart(2, '0')}-${String(fecha.getUTCDate()).padStart(2, '0')}`
}
function sumarCalendario(fecha: Date, dias: number): Date {
  const result = new Date(fecha)
  result.setUTCDate(result.getUTCDate() + dias)
  return result
}
function lunesSiguiente(fecha: Date): Date {
  const result = new Date(fecha)
  const day = result.getUTCDay()
  result.setUTCDate(result.getUTCDate() + (day === 0 ? 1 : 8 - day))
  return result
}
function lunesAnterior(fecha: Date): Date {
  const result = new Date(fecha)
  const day = result.getUTCDay()
  result.setUTCDate(result.getUTCDate() - (day === 0 ? 6 : day - 1))
  return result
}

/** Domingo de Pascua (algoritmo gregoriano); Viernes Santo y Corpus Christi. */
function easterSunday(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return fechaCalendario(year, month, day)
}

/**
 * Calendario nacional dominicano. Incluye feriados fijos, religiosos y los
 * feriados trasladables contemplados por la Ley 139-97.
 */
function feriadosRD(year: number): Set<string> {
  const dates: Date[] = [
    fechaCalendario(year, 1, 1),
    fechaCalendario(year, 2, 27),
    fechaCalendario(year, 8, 16),
    fechaCalendario(year, 9, 24),
    fechaCalendario(year, 12, 25),
  ]
  const movable = [fechaCalendario(year, 1, 6), fechaCalendario(year, 1, 21), fechaCalendario(year, 1, 26), fechaCalendario(year, 5, 1), fechaCalendario(year, 11, 6)]
  for (const holiday of movable) {
    const day = holiday.getUTCDay()
    dates.push(day === 2 || day === 3 ? lunesAnterior(holiday) : day === 4 || day === 5 || day === 6 || day === 0 ? lunesSiguiente(holiday) : holiday)
  }
  const easter = easterSunday(year)
  dates.push(sumarCalendario(easter, -2), sumarCalendario(easter, 60))
  return new Set(dates.map(isoFecha))
}
function esDiaNoLaborable(fecha: Date): boolean {
  const day = fecha.getUTCDay()
  return day === 0 || day === 6 || feriadosRD(fecha.getUTCFullYear()).has(isoFecha(fecha))
}
function siguienteDiaLaborable(fecha: Date): Date {
  const result = new Date(fecha)
  while (esDiaNoLaborable(result)) result.setUTCDate(result.getUTCDate() + 1)
  return result
}

/** Antes de las 15:00 se procesa el mismo día hábil; desde las 15:00, el próximo. */
function inicioProcesamiento(fecha: Date): Date {
  const local = partesFechaDR(fecha)
  let inicio = fechaCalendario(local.year, local.month, local.day)
  if (local.hour > 15 || (local.hour === 15 && local.minute >= 0)) inicio = sumarCalendario(inicio, 1)
  return siguienteDiaLaborable(inicio)
}
function sumarDiasLaborables(base: Date, dias: number): Date {
  // El día hábil de inicio de procesamiento cuenta como el día 1.
  // Antes se empezaba a contar al día siguiente, desplazando todas las
  // estimaciones un día (p. ej., un pedido del sábado aparecía desde martes).
  let fecha = siguienteDiaLaborable(new Date(base))
  if (dias <= 1) return fecha

  let contados = 1
  while (contados < dias) {
    fecha = sumarCalendario(fecha, 1)
    if (!esDiaNoLaborable(fecha)) contados++
  }
  return fecha
}
function sumarDiasCalendarioConEntrega(base: Date, dias: number): Date {
  return siguienteDiaLaborable(sumarCalendario(base, dias))
}
function formatoFecha(fecha: Date, conDia = true): string {
  const dia = fecha.getUTCDay()
  const num = fecha.getUTCDate()
  const mes = MESES_ES[fecha.getUTCMonth()]
  return conDia ? `${DIAS_ES[dia]} ${num} de ${mes}` : `${num} de ${mes}`
}
function calcularRango(fechaReferencia: Date, tipo: string, nombre = ''): { texto: string; fechaMin: string; fechaMax: string } {
  const info = getEntrega(tipo, nombre)
  const inicio = inicioProcesamiento(fechaReferencia)
  const torico = tipo === 'torico' || tipo === 'multifocal_torico' || (tipo === 'multifocal' && /toric|tórico|torico/i.test(nombre))
  const min = torico ? sumarDiasCalendarioConEntrega(inicio, info.dias_min) : sumarDiasLaborables(inicio, info.dias_min)
  const max = torico ? sumarDiasCalendarioConEntrega(inicio, info.dias_max) : sumarDiasLaborables(inicio, info.dias_max)
  const mismoMes = min.getUTCMonth() === max.getUTCMonth() && min.getUTCFullYear() === max.getUTCFullYear()
  const texto = isoFecha(min) === isoFecha(max)
    ? `El ${formatoFecha(min)}`
    : mismoMes
      ? `Del ${formatoFecha(min)} al ${formatoFecha(max)}`
      : `Del ${formatoFecha(min)} al ${formatoFecha(max)}`
  return { texto, fechaMin: isoFecha(min), fechaMax: isoFecha(max) }
}

/** Etiqueta estática para la ficha de producto. */
export function getFechaEntrega(tipo: string, nombre = '', sph?: string | number | null): { texto: string; corto: string } {
  const info = getEntrega(tipo, nombre, sph)
  return { texto: info.etiqueta, corto: info.etiqueta }
}
export function getEntregaTextoEmail(tipo: string, nombre = '', sph?: string | number | null): string {
  return getEntrega(tipo, nombre, sph).detalle
}
export function getFechaEntregaISO(tipo: string, nombre = '', sph?: string | number | null): string {
  return getFechaEntregaISODesdeFecha(new Date(), tipo, nombre, sph)
}
export function getFechaEntregaISODesdeFecha(fechaCreacion: string | Date, tipo: string, nombre = '', sph?: string | number | null): string {
  const fecha = fechaCreacion instanceof Date ? fechaCreacion : new Date(fechaCreacion)
  if (Number.isNaN(fecha.getTime())) return getFechaEntregaISO(tipo, nombre, sph)
  return calcularRango(fecha, tipo, nombre).fechaMax
}
export function getRangoEntregaDesdeFecha(
  fechaCreacion: string | Date, tipo: string, sph?: string | number | null, nombre = ''
): { texto: string; fechaMin: string; fechaMax: string } {
  const fecha = fechaCreacion instanceof Date ? fechaCreacion : new Date(fechaCreacion)
  if (Number.isNaN(fecha.getTime())) return { texto: 'Fecha de entrega por confirmar', fechaMin: '', fechaMax: '' }
  return calcularRango(fecha, tipo, nombre)
}
export function getRangoEntregaEstimado(tipo: string, nombre = '', referencia = new Date()) {
  return calcularRango(referencia, tipo, nombre)
}
