import { describe, it, expect } from 'vitest'
import { formatoRD } from '../lib/precios-catalogo'
describe('formato de precio', () => {
  it('muestra RD$ con separador de miles', () => {
    expect(formatoRD(3500)).toBe('RD$3,500')
    expect(formatoRD(12000)).toBe('RD$12,000')
  })
})
