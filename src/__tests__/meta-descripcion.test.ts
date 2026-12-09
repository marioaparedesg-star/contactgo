import { describe, it, expect } from 'vitest'
import { descripcionSegura } from '../lib/meta-catalogo'
describe('descripción segura para Meta', () => {
  it('quita afirmaciones de efecto médico y agrega la aclaración de receta en lentes', () => {
    const d = descripcionSegura({ nombre: 'Lente X', tipo: 'torico', descripcion: 'Ofrece corrección del astigmatismo con silicona hidrogel. Cilindros: -0.75, -1.25.' })
    expect(d).not.toMatch(/corrección|corrig/i)
    expect(d).toContain('Requiere receta vigente.')
    expect(d).toContain('Cilindros')
  })
  it('usa texto neutro cuando todo era afirmación médica', () => {
    const d = descripcionSegura({ nombre: 'Lente Y', tipo: 'esferico', descripcion: 'Trata la sequedad y cura la irritación.' })
    expect(d).toContain('Lente Y')
    expect(d).not.toMatch(/trata|cura/i)
  })
  it('no agrega receta a soluciones', () => {
    const d = descripcionSegura({ nombre: 'Solución Z', tipo: 'solucion', descripcion: 'Solución multipropósito de 90 ml.' })
    expect(d).not.toContain('Requiere receta')
  })
})
