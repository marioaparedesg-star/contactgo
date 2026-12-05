'use client'
import { getEntrega, getFechaEntrega, getRangoEntregaEstimado } from '@/lib/delivery-times'

interface Props {
  tipo: string
  nombre?: string
  sph?: string | number | null
  variant?: 'pdp' | 'cart' | 'checkout' | 'compact'
}

export default function EntregaBadge({ tipo, nombre = '', sph, variant = 'pdp' }: Props) {
  const info = getEntrega(tipo, nombre, sph)
  const fechaProducto = getFechaEntrega(tipo, nombre, sph)
  const estimacion = variant === 'cart' || variant === 'checkout'
    ? getRangoEntregaEstimado(tipo, nombre)
    : null

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full
        ${info.especial ? 'bg-amber-100 text-amber-800' : 'bg-teal-50 text-teal-800'}`}>
        {info.icono} {info.etiqueta}
      </span>
    )
  }

  if (variant === 'cart' || variant === 'checkout') {
    return (
      <div className={`flex items-start gap-1.5 mt-1 ${info.especial ? 'text-amber-700' : 'text-teal-800'}`}>
        <span className="text-sm" aria-hidden="true">{info.icono}</span>
        <div>
          <p className="text-[11px] font-bold leading-snug">
            Entrega estimada: {estimacion?.texto ?? fechaProducto.texto}
          </p>
          <p className="text-[10px] leading-snug text-slate-500">
            {info.etiqueta} · Según calendario laboral de República Dominicana
          </p>
        </div>
      </div>
    )
  }

  // Ficha de producto: conservar el plazo comercial general, sin fecharlo.
  return (
    <div className={`rounded-xl px-3 py-2.5 flex items-start gap-2 border
      ${info.especial ? 'bg-amber-50 border-amber-100' : 'bg-teal-50 border-teal-100'}`}>
      <span className="text-lg shrink-0 mt-0.5">{info.icono}</span>
      <div>
        <p className={`font-black text-sm leading-none ${info.especial ? 'text-amber-800' : 'text-teal-900'}`}>
          {fechaProducto.texto}
        </p>
      </div>
    </div>
  )
}
