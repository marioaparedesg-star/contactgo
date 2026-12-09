// Meta no permite afirmaciones de efecto médico en productos de salud.
// Quita oraciones con esas afirmaciones y añade la aclaración de receta para lentes.
const AFIRMACION_MEDICA = /(corrig|correcci[oó]n|trat|cura|alivi|mejora\w* la visi[oó]n|salud|previen|elimin)/i
export function descripcionSegura(p: { descripcion?: string | null; nombre?: string; tipo?: string }): string {
  const base = (p.descripcion ?? '').trim()
  const oraciones = base.split(/(?<=[.!?])\s+/).filter(o => o && !AFIRMACION_MEDICA.test(o))
  let texto = oraciones.join(' ').trim()
  if (!texto) texto = `${p.nombre ?? 'Producto'} disponible en ContactGo República Dominicana con entrega a domicilio.`
  const esLente = ['esferico','torico','multifocal','color'].includes(String(p.tipo ?? ''))
  if (esLente && !/receta/i.test(texto)) texto += ' Requiere receta vigente.'
  return texto.slice(0, 500)
}

