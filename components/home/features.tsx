'use client'

import Image from 'next/image'
import {
  Gauge,
  ShieldCheck,
  Headphones,
  Infinity as InfinityIcon,
  Router,
  Globe2,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

type Feature = {
  icon: typeof Gauge
  title: string
  desc: string
  /** grid span classes for the bento layout (lg and up) */
  span: string
  /** optional floating 3D visual */
  image?: string
  /** visual variant */
  tone?: 'light' | 'dark'
}

const features: Feature[] = [
  {
    icon: Gauge,
    title: 'Velocidad simétrica',
    desc: 'La misma velocidad de subida y bajada para videollamadas, gaming y trabajo sin cortes.',
    span: 'lg:col-span-4 lg:row-span-2',
    image: '/3d/gauge.png',
    tone: 'dark',
  },
  {
    icon: Router,
    title: 'Conexión estable',
    desc: 'Equipos de última generación para que la señal llegue potente a cada rincón.',
    span: 'lg:col-span-2',
    image: '/images/router-white.png',
  },
  {
    icon: Headphones,
    title: 'Soporte confiable',
    desc: 'Un equipo técnico cercano para ayudarte a mantener tu conexión.',
    span: 'lg:col-span-2',
  },
  {
    icon: InfinityIcon,
    title: 'Sin límites de datos',
    desc: 'Navega, transmite y descarga sin preocuparte por topes de consumo mensual.',
    span: 'lg:col-span-2',
  },
  {
    icon: ShieldCheck,
    title: 'Conexión segura',
    desc: 'Protección de red, monitoreo constante y buenas prácticas de ciberseguridad para tu hogar.',
    span: 'lg:col-span-2',
  },
  {
    icon: Globe2,
    title: 'Cobertura local',
    desc: 'Fibra óptica en Gualaquiza y San Carlos de las Minas.',
    span: 'lg:col-span-2',
    image: '/3d/globe.png',
  },
]

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Por qué Frannet
        </p>
        <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-secondary md:text-4xl">
          Una experiencia de internet pensada para ti
        </h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          Tecnología de fibra óptica de punta a punta, con el respaldo de un equipo que te acompaña
          en todo momento.
        </p>
      </Reveal>

      {/* Bento grid: stacks on mobile, asymmetric on desktop */}
      <div className="mt-12 grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {features.map((f, index) => {
          const isDark = f.tone === 'dark'
          return (
            <article
              key={f.title}
              data-scroll-reveal="card"
              data-scroll-delay={(index % 3) * 0.1}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-[border-color,box-shadow] duration-300 ${f.span} ${
                isDark
                  ? 'border-secondary brand-panel bg-secondary text-secondary-foreground hover:shadow-[0_30px_70px_-40px_rgba(8,25,35,0.9)]'
                  : 'border-border bg-card hover:border-primary/40 hover:shadow-[0_24px_60px_-36px_rgba(237,28,36,0.5)]'
              }`}
            >
              {/* icon chip */}
              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                  isDark
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground'
                }`}
              >
                <f.icon className="h-6 w-6" />
              </div>

              <div className="relative z-10 mt-5">
                <h3
                  className={`text-lg font-semibold ${isDark ? 'text-secondary-foreground' : 'text-secondary'}`}
                >
                  {f.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDark
                      ? 'max-w-sm text-secondary-foreground/70'
                      : f.image
                        ? 'max-w-[62%] text-muted-foreground'
                        : 'max-w-sm text-muted-foreground'
                  }`}
                >
                  {f.desc}
                </p>
              </div>

              {/* floating 3D visual */}
              {f.image ? (
                <Image
                  src={f.image || '/placeholder.svg'}
                  alt=""
                  aria-hidden
                  width={f.image === '/images/router-white.png' ? 378 : 1024}
                  height={f.image === '/images/router-white.png' ? 480 : 1024}
                  sizes={isDark ? '(max-width: 768px) 160px, 208px' : '96px'}
                  className={`pointer-events-none absolute select-none drop-shadow-[0_24px_36px_rgba(8,25,35,0.22)] will-change-transform ${
                    isDark
                      ? 'bottom-4 right-4 w-40 animate-[float_5s_ease-in-out_infinite] md:w-52'
                      : '-bottom-1 -right-1 w-20 animate-[float_4.5s_ease-in-out_infinite] md:w-24'
                  }`}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}

              {/* dark cell accent glow */}
              {isDark ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-primary/25 blur-3xl"
                />
              ) : null}
            </article>
          )
        })}
      </div>
    </section>
  )
}
