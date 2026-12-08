export const revalidate = 86400

import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import AzulLogo from '@/components/ui/AzulLogo'
import {
  ArrowRight, Clock3, MapPin, PackageCheck, ShieldCheck,
  Truck, CheckCircle2, CalendarClock, Zap, CreditCard,
} from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.contactgo.net/envios-y-entregas' },
  title: 'Envíos y Entregas | ContactGo — Lentes de Contacto RD',
  description: 'Consulta los tiempos de entrega y tarifas de envío de ContactGo en República Dominicana. Envíos a Santo Domingo y todo el país.',
}

const tiempos = [
  {
    nombre: 'Lentes esféricos',
    detalle: 'Miopía e hipermetropía',
    tiempo: '24–48 h',
    zona: 'Santo Domingo',
    nota: '24–72 h para el interior del país',
    icon: Clock3,
    destacado: true,
  },
  {
    nombre: 'Lentes de color',
    detalle: 'Colores disponibles en catálogo',
    tiempo: '24–48 h',
    zona: 'Según disponibilidad',
    nota: 'Entrega estimada',
    icon: Zap,
  },
  {
    nombre: 'Lentes multifocales',
    detalle: 'Presbicia y visión de cerca y lejos',
    tiempo: '1–5 días',
    zona: 'República Dominicana',
    nota: 'Sujeto a disponibilidad',
    icon: CalendarClock,
  },
  {
    nombre: 'Lentes tóricos',
    detalle: 'Corrección de astigmatismo',
    tiempo: '25–45 días',
    zona: 'Fabricación especial',
    nota: 'Se elaboran bajo pedido',
    icon: PackageCheck,
  },
  {
    nombre: 'Soluciones y gotas',
    detalle: 'Cuidado y mantenimiento',
    tiempo: '24–48 h',
    zona: 'Según destino',
    nota: 'Entrega estimada',
    icon: Truck,
  },
]

const tarifas = [
  { zona: 'Santo Domingo y Gran Santo Domingo', precio: 'RD$250', tipo: 'Área metropolitana' },
  { zona: 'Santiago, Punta Cana y demás provincias', precio: 'RD$350', tipo: 'Interior del país' },
]

const pasos = [
  { n: '01', titulo: 'Realiza tu pedido', texto: 'Elige tus productos y completa los datos de entrega.' },
  { n: '02', titulo: 'Confirmamos los detalles', texto: 'Verificamos la información y te enviamos la confirmación.' },
  { n: '03', titulo: 'Preparamos tu paquete', texto: 'Empacamos cuidadosamente tus productos antes del despacho.' },
  { n: '04', titulo: 'Sale a entrega', texto: 'Coordinamos el envío y compartimos los datos disponibles.' },
]

function LineIcon({ icon: Icon, className = '' }: { icon: React.ElementType, className?: string }) {
  return <Icon aria-hidden="true" className={className} strokeWidth={1.7} />
}

export default function EnviosPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white pb-16">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-[#002455] text-white">
          <div aria-hidden="true" className="absolute -right-24 -top-32 h-96 w-96 rounded-full border-[48px] border-[#01B2B7]/15" />
          <div aria-hidden="true" className="absolute -bottom-36 left-[42%] h-80 w-80 rounded-full bg-[#01B2B7]/10 blur-2xl" />
          <div className="relative mx-auto grid max-w-6xl gap-9 px-5 py-14 md:grid-cols-[1.2fr_.8fr] md:items-center md:px-8 md:py-20">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#BDF8F5]">
                <LineIcon icon={Truck} className="h-4 w-4" />
                ENTREGAS EN REPÚBLICA DOMINICANA
              </div>
              <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-[3.5rem]">
                Tus lentes, <span className="text-[#42D6D2]">más cerca</span> de ti.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-blue-100 md:text-lg">
                Recibe tus lentes de contacto donde estés. Consulta los tiempos estimados y el costo de envío antes de realizar tu pedido.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#01B2B7] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/15 transition hover:bg-[#01999E]">
                  Explorar catálogo <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#tarifas" className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                  Consultar tarifas
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm">
                <LineIcon icon={MapPin} className="mb-5 h-7 w-7 text-[#42D6D2]" />
                <p className="text-3xl font-bold tracking-tight">RD</p>
                <p className="mt-1 text-sm text-blue-100">Cobertura nacional</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm">
                <LineIcon icon={Clock3} className="mb-5 h-7 w-7 text-[#42D6D2]" />
                <p className="text-3xl font-bold tracking-tight">24–48 h</p>
                <p className="mt-1 text-sm text-blue-100">En productos disponibles</p>
              </div>
              <div className="col-span-2 flex items-center gap-4 rounded-2xl bg-[#01B2B7] p-5 text-white shadow-xl shadow-black/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <LineIcon icon={PackageCheck} className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-lg font-bold">Envío gratis</p>
                  <p className="text-sm text-white/90">En compras desde RD$8,000</p>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 shrink-0" />
              </div>
            </div>
          </div>
        </section>

        {/* Tiempos */}
        <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#01999E]">Antes de comprar</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#002455] md:text-3xl">¿Cuándo recibirás tu pedido?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Cada tipo de lente tiene un tiempo de preparación y entrega diferente. Aquí puedes consultar el estimado.</p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#E6FBFB] px-3 py-2 text-xs font-semibold text-[#006F73]">
              <Clock3 className="h-4 w-4" /> Tiempos estimados
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tiempos.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.nombre} className={`group relative overflow-hidden rounded-2xl border p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg ${item.destacado ? 'border-[#01B2B7] bg-[#E9FBFA] shadow-md shadow-[#01B2B7]/10 lg:row-span-1' : 'border-slate-200 bg-white hover:border-[#9ADFE0]'}`}>
                  {item.destacado && <div className="absolute right-0 top-0 rounded-bl-xl bg-[#01B2B7] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">Más solicitado</div>}
                  <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${item.destacado ? 'bg-[#01B2B7] text-white' : 'bg-[#EEF3F8] text-[#002455]'}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <p className="text-base font-bold text-[#002455]">{item.nombre}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.detalle}</p>
                  <p className={`mt-5 text-3xl font-bold tracking-tight ${item.destacado ? 'text-[#007F83]' : 'text-[#002455]'}`}>{item.tiempo}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{item.zona}</p>
                  <div className="mt-4 border-t border-slate-200/80 pt-3 text-xs leading-5 text-slate-500">{item.nota}</div>
                </article>
              )
            })}
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">Los plazos son estimados y pueden variar según disponibilidad, destino, horario de corte, fines de semana y días feriados.</p>
        </section>

        {/* Tarifas */}
        <section id="tarifas" className="bg-[#F3F7FB] py-14 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[.85fr_1.15fr] md:items-center md:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#01999E]">Tarifas claras</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#002455] md:text-3xl">¿Cuánto cuesta recibirlo?</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">Un costo sencillo según tu ubicación. El monto final se muestra durante el proceso de compra.</p>
              <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-[#BDEDEC] bg-white px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6FBFB] text-[#008B8F]"><LineIcon icon={PackageCheck} className="h-5 w-5" /></div>
                <div><p className="text-xs font-semibold text-slate-500">Beneficio de compra</p><p className="text-sm font-bold text-[#007F83]">Gratis desde RD$8,000</p></div>
              </div>
            </div>
            <div className="space-y-3">
              {tarifas.map((t, i) => (
                <div key={t.zona} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${i === 0 ? 'bg-[#E6FBFB] text-[#008B8F]' : 'bg-[#EEF3F8] text-[#002455]'}`}>
                      <MapPin className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <div><p className="font-bold text-[#002455]">{t.zona}</p><p className="mt-1 text-xs text-slate-500">{t.tipo}</p></div>
                  </div>
                  <p className="shrink-0 text-xl font-bold tracking-tight text-[#002455]">{t.precio}</p>
                </div>
              ))}
              <p className="px-1 text-xs leading-5 text-slate-500">En pedidos de RD$8,000 o más, el envío es gratis en todo el país.</p>
            </div>
          </div>
        </section>

        {/* Proceso */}
        <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#01999E]">Así de sencillo</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#002455] md:text-3xl">De tu pedido a tu puerta</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p, i) => (
              <div key={p.n} className="relative rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-3xl font-bold tracking-tight text-[#B7EDEC]">{p.n}</span>
                  {i < pasos.length - 1 && <ArrowRight className="hidden h-4 w-4 text-[#01B2B7] lg:block" />}
                  {i === 0 && <CheckCircle2 className="h-5 w-5 text-[#01A6AA]" />}
                  {i === 1 && <ShieldCheck className="h-5 w-5 text-[#01A6AA]" />}
                  {i === 2 && <PackageCheck className="h-5 w-5 text-[#01A6AA]" />}
                  {i === 3 && <Truck className="h-5 w-5 text-[#01A6AA]" />}
                </div>
                <h3 className="font-bold text-[#002455]">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{p.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pago y confianza */}
        <section className="mx-auto max-w-6xl px-5 pb-14 md:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-5 rounded-2xl bg-[#002455] p-6 text-white">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10"><CreditCard className="h-7 w-7 text-[#42D6D2]" strokeWidth={1.6} /></div>
              <div><p className="font-bold">Pago con tarjeta vía AZUL</p><p className="mt-1 text-sm leading-5 text-blue-100">Visa y Mastercard, crédito o débito.</p><div className="mt-3"><AzulLogo size="lg" /></div></div>
            </div>
            <div className="flex items-center gap-5 rounded-2xl border border-[#BDEDEC] bg-[#E9FBFA] p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-[#008B8F]"><ShieldCheck className="h-7 w-7" strokeWidth={1.6} /></div>
              <div><p className="font-bold text-[#002455]">Compra protegida</p><p className="mt-1 text-sm leading-5 text-slate-600">Procesamiento seguro con tecnología 3D Secure. ContactGo no almacena los datos de tu tarjeta.</p></div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#01B2B7] px-6 py-9 text-center text-white md:px-12 md:py-11">
            <div aria-hidden="true" className="absolute -right-12 -top-20 h-56 w-56 rounded-full border-[30px] border-white/10" />
            <div className="relative">
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">¿Listo para hacer tu pedido?</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/90">Explora nuestro catálogo o escríbenos si necesitas ayuda con tu entrega.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/catalogo" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#002455] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#001B40]">Ver catálogo <ArrowRight className="h-4 w-4" /></Link>
                <a href="https://wa.me/18096942268" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl border border-white/60 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20">Hablar por WhatsApp</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
