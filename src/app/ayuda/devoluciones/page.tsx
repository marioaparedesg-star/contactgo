import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Devoluciones y Garantías | ContactGo',
  description: 'Consulta las políticas de devoluciones, garantías y reclamaciones de ContactGo.',
  alternates: { canonical: 'https://www.contactgo.net/devoluciones' },
}

export default function AyudaDevolucionesPage() {
  redirect('/devoluciones')
}
