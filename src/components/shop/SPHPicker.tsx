'use client'
import { useState, useRef, useEffect } from 'react'
import { Search, X, ChevronDown } from 'lucide-react'

// ── Genera opciones con pasos correctos por fabricante ──────────────────────
// Regla universal: 0.25D hasta ±6.00, luego 0.50D hasta el máximo del producto
// Excepción: productos XR con sph_step=0.50 usan 0.50D en todo el rango
export function buildSPHOptions(
  sphMin   = -20.00,
  sphMax   = 8.00,
  sphStep  = 0.25,
  sphPlano = false
): { neg: string[]; pos: string[] } {
  const round2 = (v: number) => Math.round(v * 100) / 100
  const fmt    = (v: number) => v >= 0
    ? `+${Math.abs(v).toFixed(2)}`   // +0.25, +1.00, etc.
    : v.toFixed(2)                   // -0.25, -1.00, etc.

  const neg: string[] = []
  const pos: string[] = []

  // Negativos (de 0 hacia abajo hasta sphMin)
  if (sphMin < 0) {
    const BREAK = -6.00  // punto de cambio de paso
    let v = -0.25
    while (v >= sphMin) {
      neg.push(fmt(round2(v)))
      const step = (sphStep === 0.50 || v <= BREAK) ? 0.50 : 0.25
      v = round2(v - step)
    }
  }

  // Plano (0.00) si el producto lo admite
  if (sphPlano) {
    pos.push('0.00')
  }

  // Positivos (de 0 hacia arriba hasta sphMax)
  if (sphMax > 0) {
    const BREAK = 6.00
    let v = 0.25
    while (v <= sphMax) {
      pos.push(fmt(round2(v)))
      const step = (sphStep === 0.50 || v >= BREAK) ? 0.50 : 0.25
      v = round2(v + step)
    }
  }

  return { neg, pos }
}

// Opciones por defecto (rango universal)
const DEFAULT = buildSPHOptions(-20.00, 8.00, 0.25, false)

interface Props {
  label:    string
  value:    string
  onChange: (v: string) => void
  placeholder?: string
  hint?:    string
  // Rango del fabricante
  sphMin?:  number
  sphMax?:  number
  sphStep?: number
  sphPlano?: boolean
  availableValues?: (number | string)[]
}

export default function SPHPicker({
  label, value, onChange,
  placeholder = 'Selecciona tu graduación',
  hint,
  sphMin  = -20.00,
  sphMax  = 8.00,
  sphStep = 0.25,
  sphPlano = false,
  availableValues = [],
}: Props) {
  const generated = buildSPHOptions(sphMin, sphMax, sphStep, sphPlano)
  const exactValues = availableValues.length
    ? availableValues.map(v => Number(v)).filter(v => Number.isFinite(v) && v >= sphMin && v <= sphMax).map(v => v > 0 ? `+${v.toFixed(2)}` : v === 0 ? '0.00' : v.toFixed(2))
    : [...generated.neg, ...generated.pos]
  const NEG = exactValues.filter(v => Number(v) < 0).sort((a,b) => Number(b)-Number(a))
  const POS = exactValues.filter(v => Number(v) >= 0).sort((a,b) => Number(a)-Number(b))

  const [open, setOpen]     = useState(false)
  const [search, setSearch] = useState('')
  const panelRef            = useRef<HTMLDivElement>(null)
  const searchRef           = useRef<HTMLInputElement>(null)
  const selectedRef         = useRef<HTMLButtonElement>(null)

  // Filtrar búsqueda
  const q            = search.replace('+', '').toLowerCase()
  const filteredNeg  = q ? NEG.filter(v => v.includes(q))  : NEG
  const filteredPos  = q ? POS.filter(v => v.replace('+','').includes(q)) : POS
  const hasResults   = filteredNeg.length > 0 || filteredPos.length > 0

  // Cerrar al click externo
  useEffect(() => {
    if (!open) return
    const fn = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [open])

  // Foco + scroll al abrir
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        searchRef.current?.focus()
        selectedRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
      }, 60)
    } else {
      setSearch('')
    }
  }, [open])

  // Normalizar el valor para comparación y display
  const normalize = (v: string) => {
    const n = parseFloat(v)
    if (isNaN(n)) return v
    return n > 0 ? `+${Math.abs(n).toFixed(2)}` : n === 0 ? '0.00' : n.toFixed(2)
  }

  const normValue   = value ? normalize(value) : ''
  const isNeg       = normValue.startsWith('-')
  const isPlano     = normValue === '0.00'
  const isPos       = !isNeg && !isPlano && normValue !== ''

  const displayVal  = normValue
    ? (isNeg ? normValue : isPlano ? 'Plano (0.00)' : normValue)
    : null

  const select = (raw: string) => {
    // Guardar el valor normalizado con el signo +
    onChange(normalize(raw))
    setOpen(false)
  }

  const matchVal = (option: string) => normalize(option) === normValue

  return (
    <div className="space-y-1.5 relative" ref={panelRef}>

      {/* Label + badge */}
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">{label}</label>
        {normValue && (
          <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
            isNeg   ? 'bg-[#EEF2F8] text-[#002455]'
            : isPlano ? 'bg-gray-100 text-gray-700'
            : 'bg-[#E6FBFB] text-[#016A6D]'
          }`}>
            {displayVal}
            {' '}
            <span className="font-normal opacity-60 text-[9px]">
              {isNeg ? 'miopía' : isPlano ? 'plano' : 'hipermetropía'}
            </span>
          </span>
        )}
      </div>
      {hint && <p className="text-[10px] text-gray-400">{hint}</p>}

      {/* Botón principal */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold transition-all ${
          open
            ? 'border-primary-500 bg-[#E6FBFB] shadow-sm'
            : normValue
              ? 'border-primary-300 bg-white text-gray-900'
              : 'border-gray-200 bg-white text-gray-400 hover:border-gray-300'
        }`}
        style={{ minHeight: '52px' }}>
        <span className={normValue ? 'text-gray-900 font-black' : ''}>
          {normValue ? `SPH ${displayVal}` : placeholder}
        </span>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {normValue && (
            <span
              role="button" tabIndex={0}
              onClick={e => { e.stopPropagation(); onChange(''); setOpen(false) }}
              onKeyDown={e => e.key === 'Enter' && (e.stopPropagation(), onChange(''), setOpen(false))}
              className="w-5 h-5 rounded-full bg-gray-200 hover:bg-red-100 flex items-center justify-center cursor-pointer"
              aria-label="Limpiar">
              <X className="w-3 h-3 text-gray-500 hover:text-red-500" />
            </span>
          )}
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {/* Panel dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-2xl border border-gray-100 shadow-2xl shadow-black/10 overflow-hidden">

          {/* Búsqueda */}
          <div className="p-3 border-b border-gray-50">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
              <Search className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                inputMode="decimal"
                placeholder={`Rango: ${sphMin.toFixed(2)} a +${sphMax.toFixed(2)}`}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder:text-gray-400"
                style={{ fontSize: '16px' }}
              />
              {search && (
                <button onClick={() => setSearch('')} className="p-0.5">
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              )}
            </div>
          </div>

          {/* Cabecera columnas */}
          <div className="grid grid-cols-2 border-b border-gray-100">
            <div className="flex items-center justify-center gap-1.5 py-2.5 bg-[#F7F9FC]">
              <span className="w-5 h-5 rounded-full bg-[#002455] flex items-center justify-center">
                <span className="text-white text-[11px] font-black leading-none">−</span>
              </span>
              <span className="text-[11px] font-black text-[#002455] uppercase tracking-wide">Miopía</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-2.5 bg-[#F7F9FC] border-l border-gray-100">
              <span className="w-5 h-5 rounded-full bg-[#F7F9FC]0 flex items-center justify-center">
                <span className="text-white text-[11px] font-black leading-none">+</span>
              </span>
              <span className="text-[11px] font-black text-[#002455] uppercase tracking-wide">
                {sphPlano ? 'Plano / Hipermetropía' : 'Hipermetropía'}
              </span>
            </div>
          </div>

          {/* Grid de valores */}
          <div className="overflow-y-auto" style={{ maxHeight: '280px' }}>
            {!hasResults ? (
              <div className="py-8 text-center text-sm text-gray-400">
                No encontrado — verifica tu receta
              </div>
            ) : (
              <div className="grid grid-cols-2 divide-x divide-gray-50">

                {/* Negativos */}
                <div>
                  {filteredNeg.map(v => {
                    const sel = matchVal(v)
                    return (
                      <button
                        key={v}
                        ref={sel ? selectedRef : undefined}
                        type="button"
                        onClick={() => select(v)}
                        className={`w-full text-center py-2.5 text-sm font-medium border-b border-gray-50 last:border-0 transition-colors ${
                          sel
                            ? 'bg-[#002455] text-white font-black'
                            : 'text-gray-700 hover:bg-[#F7F9FC] hover:text-[#002455]'
                        }`}>
                        {v}
                      </button>
                    )
                  })}
                  {filteredNeg.length === 0 && (
                    <div className="py-4 text-center text-xs text-gray-300">
                      Sin valores negativos
                    </div>
                  )}
                </div>

                {/* Plano + Positivos */}
                <div>
                  {filteredPos.map(v => {
                    const sel = matchVal(v)
                    const isPlanoRow = v === '0.00'
                    return (
                      <button
                        key={v}
                        ref={sel ? selectedRef : undefined}
                        type="button"
                        onClick={() => select(v)}
                        className={`w-full text-center py-2.5 text-sm font-medium border-b border-gray-50 last:border-0 transition-colors ${
                          sel && isPlanoRow
                            ? 'bg-gray-600 text-white font-black'
                            : sel
                              ? 'bg-[#F7F9FC]0 text-white font-black'
                              : isPlanoRow
                                ? 'text-gray-500 hover:bg-gray-50 italic'
                                : 'text-gray-700 hover:bg-[#F7F9FC] hover:text-[#016A6D]'
                        }`}>
                        {isPlanoRow ? 'Plano' : v}
                      </button>
                    )
                  })}
                  {filteredPos.length === 0 && (
                    <div className="py-4 text-center text-xs text-gray-300">
                      Sin valores positivos
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-50 px-4 py-2.5 bg-gray-50 flex items-center justify-between">
            <p className="text-[10px] text-gray-400">
              Rango: {sphMin.toFixed(2)} a +{sphMax.toFixed(2)}
            </p>
            <button type="button" onClick={() => setOpen(false)}
              className="text-[10px] font-bold text-primary-600 hover:text-primary-700">
              Cerrar 
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
