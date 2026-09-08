'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { HeroScene } from './hero-scene'
import { whatsappUrl } from '@/lib/site-config'
import { WhatsAppGlyph } from '@/components/whatsapp-button'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid">
      {/* Giant outlined backdrop word */}
      <div
        aria-hidden
        data-scroll-drift="-70"
        className="pointer-events-none absolute inset-x-0 bottom-[8%] flex justify-center overflow-hidden"
      >
        <span className="select-none whitespace-nowrap font-sans text-[26vw] font-extrabold leading-none tracking-tighter text-outline md:text-[20vw]">
          FRANNET
        </span>
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pb-24 pt-28 md:min-h-[90vh] md:grid-cols-2 md:gap-8 md:px-6 md:pb-20 md:pt-32">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-foreground/70 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Fibra óptica en Ecuador
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-balance font-sans text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-secondary md:text-7xl lg:text-8xl"
          >
            Internet de fibra,
            <br />
            <span className="brand-gradient-text">óptica y rápida.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Internet de fibra óptica desde $20 al mes, con instalación gratuita y soporte técnico
            confiable. Disponibles en Gualaquiza y San Carlos de las Minas.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5 hover:bg-[var(--brand-red-dark)]"
            >
              <WhatsAppGlyph className="h-5 w-5" />
              Contrata ahora
            </a>
            <Link
              href="/planes"
              className="group inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-background px-7 py-4 text-base font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              Ver planes
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-6">
            {[
              { value: '500 Mbps', label: 'Velocidad máx.' },
              { value: '$20', label: 'Planes desde / mes' },
              { value: 'Gratis', label: 'Instalación' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating 3D scene */}
        <div data-scroll-drift="55" className="relative z-0">
          <HeroScene />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center md:flex"
      >
        <span className="flex flex-col items-center gap-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Desliza para explorar
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </span>
      </motion.div>
    </section>
  )
}
