'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { Gauge } from 'lucide-react'

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    const start = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, reduce])

  return (
    <span ref={ref}>
      {reduce ? to : value}
      {suffix}
    </span>
  )
}

const stats = [
  { to: 3, suffix: '', label: 'Planes para elegir' },
  { to: 500, suffix: ' Mbps', label: 'Velocidad tope' },
  { to: 2, suffix: '', label: 'Localidades con cobertura' },
  { to: 0, suffix: ' USD', label: 'Costo de instalación' },
]

export function SpeedBand() {
  return (
    <section className="relative overflow-hidden brand-panel bg-secondary py-20 text-secondary-foreground md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div data-scroll-reveal className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary">
              <Gauge className="h-4 w-4" />
              Rendimiento real
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold md:text-4xl">
              Números que respaldan tu conexión
            </h2>
          </div>
          <a
            href="https://fast.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            Mide tu velocidad ahora
          </a>
        </div>

        <div data-scroll-line aria-hidden className="mt-10 h-px bg-gradient-to-r from-primary via-primary/50 to-transparent" />
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-scroll-reveal="card"
              data-scroll-delay={i * 0.1}
            >
              <p className="text-4xl font-extrabold text-primary md:text-5xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-secondary-foreground/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
