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
        ${info.especial ? 'bg-[#F3F5F8] text-[#002455]' : 'bg-[#E6FBFB] text-[#016A6D]'}`}>
        {info.icono} {info.etiqueta}
      </span>
    )
  }

  if (variant === 'cart' || variant === 'checkout') {
    return (
      <div className={`flex items-start gap-1.5 mt-1 ${info.especial ? 'text-[#526174]' : 'text-[#016A6D]'}`}>
        <span className="text-sm" aria-hidden="true">{info.icono}</span>
        <div>
          <p className="text-[11px] font-bold leading-snug">
            Entrega estimada: {estimacion?.texto ?? fechaProducto.texto}
          </p>
        </div>
      </div>
    )
  }

  // Ficha de producto: conservar el plazo comercial general, sin fecharlo.
  return (
    <div className={`rounded-xl px-3 py-2.5 flex items-start gap-2 border
      ${info.especial ? 'bg-[#F7F9FC] border-[#E5EAF0]' : 'bg-[#F7F9FC] border-[#E5EAF0]'}`}>
      <span className="text-lg shrink-0 mt-0.5">{info.icono}</span>
      <div>
        <p className={`font-black text-sm leading-none ${info.especial ? 'text-[#002455]' : 'text-[#002455]'}`}>
          {fechaProducto.texto}
        </p>
      </div>
    </div>
  )
}
