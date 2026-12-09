'use client'
import GoogleSellerRatingBadge from '@/components/trust/GoogleSellerRatingBadge'
import Link from 'next/link'
import { trackWhatsappHelp } from '@/lib/analytics'

export default function Footer() {
  return (
    <footer className="bg-[#001F4A] text-gray-400 mt-16">

      {/* ── Móvil: acordeón compacto / Desktop: 4 columnas ── */}
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] md:pb-6">

        {/* Fila superior: logo + redes sociales */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col gap-0.5">
            <img src="/logo.png" alt="ContactGo" width="160" height="29" className="h-6 w-auto object-contain object-left" />
            {/* MEJORA-7: Ubicación física visible */}
            <span className="text-gray-400 text-[10px]">Tienda en línea especializada en lentes de contacto en República Dominicana</span>
            {/* WhatsApp clickeable */}
            <a href="https://wa.me/18096942268?text=Hola%20ContactGo" target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsappHelp('footer')} className="text-[#01B2B7] text-[11px] font-semibold hover:text-white transition-colors">
               Escríbenos por WhatsApp
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://www.instagram.com/contactgord" aria-label="ContactGo en Instagram"
              target="_blank" rel="noopener noreferrer"
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#018E92] flex items-center justify-center transition-colors">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=1063834443484441" aria-label="ContactGo en Facebook"
              target="_blank" rel="noopener noreferrer"
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#018E92] flex items-center justify-center transition-colors">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://wa.me/18096942268" aria-label="Contactar por WhatsApp"
              target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsappHelp('footer')}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#018E92] flex items-center justify-center transition-colors">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Links: 4 columnas en móvil compacto */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-y-5 mb-8 sm:mb-6">

          {/* Productos */}
          <div>
            <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2.5">Productos</p>
            <ul className="space-y-1.5">
              {[
                ['Esféricos', '/esfericos'],
                ['Tóricos', '/toricos'],
                ['Multifocales', '/multifocales'],
                ['Color', '/color'],
                ['Soluciones', '/soluciones'],
                ['Gotas', '/catalogo?tipo=gota'],
              ].map(([l, h]) => (
                <li key={h}>{h.startsWith('http') ? <a href={h} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">{l}</a> : <Link href={h} className="text-xs text-gray-400 hover:text-white transition-colors">{l}</Link>}</li>
              ))}
              <li><button type="button" onClick={() => window.dispatchEvent(new Event('cg-open-cookie-preferences'))} className="text-xs text-gray-400 hover:text-white transition-colors">Preferencias de cookies</button></li>
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2.5">Ayuda</p>
            <ul className="space-y-1.5">
              {[
                ['Centro de ayuda', '/ayuda'],
                ['Envíos', '/envios-y-entregas'],
                ['Devoluciones', '/devoluciones'],
                ['Garantías', '/garantias'],
                ['Reclamaciones', '/reclamaciones'],
                ['Mi Receta', '/receta'],
                ['Política de Receta', '/politica-receta'],
                ['FAQ', '/faq'],
                ['Blog', '/blog'],
              ].map(([l, h]) => (
                <li key={h}>{h.startsWith("http") ? <a href={h} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">{l}</a> : <Link href={h} className="text-xs text-gray-400 hover:text-white transition-colors">{l}</Link>}</li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2.5">Contacto</p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="https://wa.me/18096942268?text=Hola%20ContactGo" target="_blank" rel="noopener noreferrer"
                  aria-label="WhatsApp ContactGo" onClick={() => trackWhatsappHelp('footer')}
                  className="text-gray-400 hover:text-white transition-colors">
                   WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:info@contactgo.net"
                  className="text-gray-400 hover:text-white transition-colors">
                  info@contactgo.net
                </a>
              </li>
              <li className="text-gray-400 leading-relaxed">
                <span className="block text-gray-300 font-semibold mb-1">Dirección comercial</span>
                <span>Av. Winston Churchill No. 95, Torre Empresarial Blue Mall, Piso 23, Ensanche Piantini, Santo Domingo, República Dominicana</span>
              </li>
              <li className="text-gray-400 leading-relaxed">
                Atención y operación digital en República Dominicana
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2.5">Empresa</p>
            <ul className="space-y-1.5">
              {[
                ['Nosotros', '/sobre-nosotros'],
                ['Reseñas en Google', 'https://g.page/r/Cb-RwE6S9vzgECE/review'],
              ['Referidos ', '/referidos'],
                ['Seguridad', '/seguridad'],
                ['Privacidad', '/privacidad'],
                ['Términos', '/terminos'],
                ['Aviso legal', '/aviso-legal'],
              ].map(([l, h]) => (
                <li key={h}><Link href={h} className="text-xs text-gray-400 hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Google Seller Rating */}
        <div className="border-t border-gray-800 pt-4 flex items-center justify-center min-h-[32px]">
          <GoogleSellerRatingBadge />
        </div>

        {/* Pagos + copyright en una sola fila */}
        <div className="border-t border-gray-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5 order-2 sm:order-1">
            <p className="text-[11px] text-gray-300">
              © 2026 ContactGo<sup className="text-[8px]">®</sup> — República Dominicana · WhatsApp: (809) 694-2268
            </p>
            <p className="text-[10px] text-gray-300">
              ContactGo<sup className="text-[7px]">®</sup> es un nombre comercial registrado — ONAPI Núm. 944205
            </p>
            {/* RNC pendiente de aprobación DGII — descomentar cuando esté activo */}
            {/* <p className="text-[10px] text-gray-300">
              ContactGo SRL · RNC: 1-32-30854-5 · Santo Domingo, DO
            </p> */}
          </div>
          <div className="flex items-center gap-2 order-1 sm:order-2">
            <img src="/visa-blue.png" alt="Visa" width="38" height="12" className="h-4 opacity-50 object-contain" />
            <img src="/mastercard.png" alt="Mastercard" width="24" height="19" className="h-4 opacity-60 object-contain" />
            <span className="text-[10px] text-gray-300 border border-gray-600 px-1.5 py-0.5 rounded"> SSL</span>
            <img src="/azul-badge.png" alt="Pago seguro AZUL" width="28" height="28" className="h-7 w-7 opacity-80 object-contain rounded" />
          </div>
        </div>

      </div>
    </footer>
  )
}
