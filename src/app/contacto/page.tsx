'use client'
import { useState } from 'react'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import MailLink from '@/components/ui/MailLink'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CONTACTGO_INFO, getDeliveryPolicyText } from '@/lib/contactgo-policy'

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', tipo: 'Consulta sobre lentes', mensaje: '' })
  const [estado, setEstado] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')

  const tipos = [
    'Consulta sobre lentes',
    'Ayuda con mi pedido',
    'Información de precios',
    'Problema con mi cuenta',
    'Quiero saber mi graduación',
    'Otro',
  ]

  async function handleSubmit() {
    if (!form.nombre || !form.mensaje) return
    setEstado('loading')
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setEstado('ok')
      else setEstado('error')
    } catch {
      setEstado('error')
    }
  }

  return (
    <><Navbar />
    <main className="max-w-xl mx-auto px-4 py-12 pb-24">

      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-primary-600">Inicio</Link>
        <span>/</span>
        <span className="text-gray-600">Contacto</span>
      </div>

      <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Contáctanos</h1>
      <p className="text-gray-500 mb-8">Especialistas en lentes de contacto — te respondemos lo antes posible.</p>

      {/* Canales rápidos */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <a href={`${CONTACTGO_INFO.contact.whatsappUrl}?text=Hola%20ContactGo`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 border border-gray-100 rounded-2xl hover:border-teal-200 hover:bg-teal-50/30 transition-all">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center shrink-0">
            <svg viewBox="0 0 32 32" className="w-5 h-5 fill-teal-700"><path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.619 4.587 1.773 6.56L2.667 29.333l6.907-1.747A13.244 13.244 0 0016.004 29.333c7.363 0 13.333-5.973 13.333-13.333S23.367 2.667 16.004 2.667zm5.84 15.013c-.32-.16-1.893-.933-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-.96 1.28-.133.213-.267.24-.587.08s-1.147-.427-2.187-1.36c-.8-.72-1.347-1.6-1.507-1.867-.133-.267-.013-.4.107-.547.107-.107.24-.293.373-.427.133-.133.16-.24.24-.4.08-.16.04-.293-.027-.427-.08-.133-.72-1.733-.987-2.373-.267-.64-.547-.547-.72-.547H12.2c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.24 3.413 5.44 4.787.76.32 1.347.52 1.813.667.76.24 1.453.213 2 .133.613-.08 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"/></svg>
          </div>
          <div>
            <p className="text-xs text-gray-500">WhatsApp</p>
            <p className="text-sm font-bold text-gray-900">Escríbenos</p>
          </div>
        </a>
        <MailLink className="flex items-center gap-3 p-4 border border-gray-100 rounded-2xl hover:border-primary-200 hover:bg-teal-50/20 transition-all">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <div>
            <p className="text-xs text-gray-500">Email</p>
            <p className="text-sm font-bold text-gray-900">{CONTACTGO_INFO.contact.email}</p>
          </div>
        </MailLink>
      </div>

      {/* Formulario */}
      {estado === 'ok' ? (
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-teal-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
          </div>
          <h2 className="font-bold text-gray-900 text-xl mb-2">¡Mensaje recibido!</h2>
          <p className="text-gray-600 text-sm mb-6">Te responderemos lo antes posible. Si dejaste tu email, también te enviamos una confirmación.</p>
          <Link href="/catalogo" className="inline-flex items-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo de lentes →</Link>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-gray-900">Envíanos un mensaje</h2>

          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
            <input
              type="text"
              value={form.nombre}
              onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
              placeholder="Tu nombre completo"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-primary-400"
            />
          </div>

          {/* Email y Teléfono */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="tu@email.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
              <input
                type="tel"
                value={form.telefono}
                onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
                placeholder="809-000-0000"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>
          </div>

          {/* Tipo de consulta */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">¿En qué podemos ayudarte?</label>
            <select
              value={form.tipo}
              onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200 bg-white"
            >
              {tipos.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Mensaje */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje *</label>
            <textarea
              value={form.mensaje}
              onChange={e => setForm(f => ({ ...f, mensaje: e.target.value }))}
              placeholder="Cuéntanos en qué podemos ayudarte..."
              rows={4}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200 resize-none"
            />
          </div>

          {estado === 'error' && (
            <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">Hubo un error al enviar. Intenta de nuevo o escríbenos al email.</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={estado === 'loading' || !form.nombre || !form.mensaje}
            className="w-full bg-teal-500 text-white font-bold py-3 rounded-xl hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {estado === 'loading' ? 'Enviando...' : 'Enviar mensaje →'}
          </button>

          <p className="text-xs text-gray-400 text-center">Horario de atención: {CONTACTGO_INFO.supportHours.summary}</p>
        </div>
      )}

      {/* CTA catálogo */}
      <div className="mt-8 bg-gradient-to-br from-teal-50 to-teal-50 border border-primary-100 rounded-2xl p-6 text-center">
        <p className="font-bold text-gray-900 mb-1">¿Buscas lentes de contacto?</p>
        <p className="text-sm text-gray-500 mb-4">{getDeliveryPolicyText()} · Pago seguro con AZUL</p>
        <Link href="/catalogo" className="inline-flex items-center gap-2 bg-teal-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-teal-600 transition-colors text-sm">Ver catálogo completo →</Link>
      </div>

    </main>
    <Footer /></>
  )
}
