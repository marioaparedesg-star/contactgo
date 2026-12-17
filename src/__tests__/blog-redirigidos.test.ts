import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import { BLOG_REDIRIGIDOS } from '../lib/blog-redirigidos'
describe('lista de redirecciones del blog', () => {
  it('coincide con las redirecciones de next.config.js', () => {
    const cfg = readFileSync('next.config.js', 'utf8')
    const fuentes = [...cfg.matchAll(/source: '\/blog\/([a-z0-9-]+)', destination: '\/blog\//g)].map(m => m[1])
    expect([...new Set(fuentes)].sort()).toEqual([...BLOG_REDIRIGIDOS].sort())
  })
})
