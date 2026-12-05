/**
 * Fuente única de verdad para información pública y comercial de ContactGo.
 * Las páginas públicas deben importar estos valores; evitar duplicarlos como texto literal.
 */
export const CONTACTGO_INFO = {
  brand: {
    name: 'ContactGo',
    positioning: 'Tienda en línea 100% especializada en lentes de contacto en República Dominicana.',
    distribution: 'Trabajamos a través de canales de distribución autorizados.',
    authenticity: 'Los productos se entregan sellados y en su empaque original.',
  },
  contact: {
    whatsappDisplay: '(809) 694-2268',
    whatsappDigits: '18096942268',
    telephone: '+1-809-694-2268',
    whatsappUrl: 'https://wa.me/18096942268',
    email: 'info@contactgo.net',
    address: 'Av. Winston Churchill No. 95, Torre Empresarial Blue Mall, Piso 23, Ensanche Piantini, Santo Domingo, República Dominicana',
    addressShort: 'Av. Winston Churchill No. 95, Torre Empresarial Blue Mall, Piso 23, Ensanche Piantini, Santo Domingo',
    addressNote: 'Dirección comercial. La atención y operación se realizan de forma digital; coordina cualquier visita previamente.',
  },
  supportHours: {
    weekdays: 'Lunes a viernes, de 9:00 a. m. a 9:00 p. m.',
    saturday: 'Sábados, de 9:00 a. m. a 6:00 p. m.',
    sunday: 'Domingos: cerrado.',
    summary: 'Lunes a viernes · 9:00 a. m. a 9:00 p. m. · Sábados · 9:00 a. m. a 6:00 p. m. · Domingos cerrado.',
  },
  shipping: {
    freeFrom: 8000,
    santoDomingo: 250,
    interior: 350,
  },
  delivery: {
    spherical: '24–48 horas en Santo Domingo y Santiago; 24–72 horas en el resto del país.',
    color: 'Al siguiente día laborable, sujeto a disponibilidad del color y la graduación.',
    multifocal: '1–5 días.',
    toric: 'Bajo pedido, 25–45 días.',
    care: '24 horas para soluciones y gotas disponibles.',
  },
  returns: {
    sealedDays: 7,
    toricCancellationHours: 48,
  },
} as const

export function getShippingPolicyText(): string {
  const { shipping } = CONTACTGO_INFO
  return `Santo Domingo y Gran Santo Domingo: RD$${shipping.santoDomingo}. Interior del país: RD$${shipping.interior}. Envío gratis en compras desde RD$${shipping.freeFrom.toLocaleString('es-DO')}.`
}

export function getDeliveryPolicyText(): string {
  const { delivery } = CONTACTGO_INFO
  return `Esféricos: ${delivery.spherical} Lentes de color: ${delivery.color} Multifocales: ${delivery.multifocal} Tóricos: ${delivery.toric} Soluciones y gotas: ${delivery.care}`
}

export function getContactPolicyText(): string {
  const { contact } = CONTACTGO_INFO
  return `WhatsApp: ${contact.whatsappDisplay}. Correo: ${contact.email}. Dirección comercial: ${contact.address}.`
}
