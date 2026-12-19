import { describe, it, expect } from 'vitest'
import { bloqueadoEnCierre, enCierre } from '../lib/disponibilidad'
const dentro = new Date('2026-12-25T15:00:00-04:00')
const fuera = new Date('2027-01-12T15:00:00-04:00')
describe('disponibilidad en cierre de laboratorios', () => {
  it('detecta el periodo', () => { expect(enCierre(dentro)).toBe(true); expect(enCierre(fuera)).toBe(false) })
  it('bloquea esféricos y multifocales de Alcon y CooperVision', () => {
    expect(bloqueadoEnCierre({ nombre: 'Biofinity®', marca: 'COOPERVISION', tipo: 'esferico' }, undefined, dentro)).toBe(true)
    expect(bloqueadoEnCierre({ nombre: 'AIR OPTIX® plus HydraGlyde® Multifocal', marca: 'ALCON', tipo: 'multifocal' }, undefined, dentro)).toBe(true)
    expect(bloqueadoEnCierre({ nombre: 'PRECISION1®', marca: 'ALCON', tipo: 'esferico' }, undefined, dentro)).toBe(true)
    expect(bloqueadoEnCierre({ nombre: 'clariti® 1 day', marca: 'COOPERVISION', tipo: 'esferico' }, undefined, dentro)).toBe(true)
  })
  it('permite tóricos de Alcon y CooperVision, incluido Proclear multifocal tórico', () => {
    expect(bloqueadoEnCierre({ nombre: 'Biofinity® Toric', marca: 'COOPERVISION', tipo: 'torico' }, undefined, dentro)).toBe(false)
    expect(bloqueadoEnCierre({ nombre: 'Proclear® Multifocal Toric', marca: 'COOPERVISION', tipo: 'multifocal' }, undefined, dentro)).toBe(false)
  })
  it('AIR OPTIX COLORS: con graduación bloqueado, sin graduación permitido', () => {
    const p = { nombre: 'AIR OPTIX® COLORS', marca: 'ALCON', tipo: 'color' }
    expect(bloqueadoEnCierre(p, { sph_od: -2, sph_oi: -2 }, dentro)).toBe(true)
    expect(bloqueadoEnCierre(p, { sph_od: null, sph_oi: null }, dentro)).toBe(false)
  })
  it('Bausch+Lomb: esféricos y multifocales bloqueados, tóricos disponibles', () => {
    expect(bloqueadoEnCierre({ nombre: 'Bausch+Lomb ULTRA®', marca: 'BAUSCH+LOMB', tipo: 'esferico' }, undefined, dentro)).toBe(true)
    expect(bloqueadoEnCierre({ nombre: 'Bausch+Lomb ULTRA® for Presbyopia', marca: 'BAUSCH+LOMB', tipo: 'multifocal' }, undefined, dentro)).toBe(true)
    expect(bloqueadoEnCierre({ nombre: 'Bausch+Lomb ULTRA® for Astigmatism', marca: 'BAUSCH+LOMB', tipo: 'torico' }, undefined, dentro)).toBe(false)
  })
  it('fuera del periodo nada está bloqueado', () => {
    expect(bloqueadoEnCierre({ nombre: 'Biofinity®', marca: 'COOPERVISION', tipo: 'esferico' }, undefined, fuera)).toBe(false)
  })
})
