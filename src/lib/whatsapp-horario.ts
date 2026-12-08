// Ventana de atención y envío de WhatsApp: lunes a viernes 9:00 a. m.–8:00 p. m.,
// sábados 9:00 a. m.–7:00 p. m.; domingos cerrado.
// Hora de República Dominicana (America/Santo_Domingo). El límite final es exclusivo.
export const ZONA_RD = 'America/Santo_Domingo'
export const HORA_INICIO = 9   // 09:00 incluido
export const HORA_FIN_SEMANA = 20 // Lunes a viernes: 20:00 excluido
export const HORA_FIN_SABADO = 19 // Sábado: 19:00 excluido

type Partes = { dow: number; hour: number; minute: number }

// dow: 0=domingo ... 6=sábado, en hora de RD
export function partesRD(d: Date): Partes {
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONA_RD, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  })
  const p: Record<string, string> = {}
  for (const x of f.formatToParts(d)) p[x.type] = x.value
  const dias = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return { dow: dias.indexOf(p.weekday), hour: Number(p.hour), minute: Number(p.minute) }
}

export function enVentanaWhatsApp(d: Date = new Date()): boolean {
  const { dow, hour } = partesRD(d)
  if (dow >= 1 && dow <= 5) return hour >= HORA_INICIO && hour < HORA_FIN_SEMANA
  if (dow === 6) return hour >= HORA_INICIO && hour < HORA_FIN_SABADO
  return false
}

// Próximo instante (>= d) en que se permite enviar: próximo día hábil a las 9:00 RD.
export function proximaVentanaWhatsApp(d: Date = new Date()): Date {
  if (enVentanaWhatsApp(d)) return d
  // RD no tiene horario de verano: UTC-4 fijo. 9:00 RD = 13:00 UTC.
  for (let k = 0; k <= 8; k++) {
    const base = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + k, 13, 0, 0))
    if (base.getTime() <= d.getTime()) continue
    const { dow } = partesRD(base)
    if (dow >= 1 && dow <= 6) return base
  }
  throw new Error('No se pudo calcular la próxima ventana de WhatsApp')
}
