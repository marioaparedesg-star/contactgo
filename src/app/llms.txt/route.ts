import { CONTACTGO_INFO, getShippingPolicyText, getDeliveryPolicyText } from '@/lib/contactgo-policy'

export const revalidate = 300

export async function GET() {
  const body = [
    '# ContactGo — Información oficial',
    '',
    CONTACTGO_INFO.brand.positioning,
    CONTACTGO_INFO.brand.distribution,
    CONTACTGO_INFO.brand.authenticity,
    '',
    '## Envíos y entregas',
    getShippingPolicyText(),
    getDeliveryPolicyText(),
    '',
    '## Contacto',
    `WhatsApp: ${CONTACTGO_INFO.contact.whatsappDisplay}`,
    `Correo: ${CONTACTGO_INFO.contact.email}`,
    `Dirección comercial: ${CONTACTGO_INFO.contact.address}`,
    CONTACTGO_INFO.contact.addressNote,
    CONTACTGO_INFO.supportHours.summary,
    '',
    '## Políticas',
    `Devoluciones: ${CONTACTGO_INFO.returns.sealedDays} días para productos sellados, sin abrir y en su empaque original.`,
    `Cancelación de pedidos tóricos: dentro de las primeras ${CONTACTGO_INFO.returns.toricCancellationHours} horas desde la confirmación.`,
    '',
    'Para información vigente de envíos, consulta https://www.contactgo.net/ayuda/envios.',
    'Para ver precios y disponibilidad vigentes, consulta el catálogo de ContactGo.',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
