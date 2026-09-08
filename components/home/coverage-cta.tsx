'use client'

import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { whatsappUrl } from '@/lib/site-config'
import { WhatsAppGlyph } from '@/components/whatsapp-button'

export function CoverageCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div data-scroll-reveal="card" className="relative overflow-hidden rounded-3xl border border-border bg-accent px-6 py-14 md:px-14 md:py-20">
        <div data-scroll-drift="-90"
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/15 blur-2xl"
        />
        <div data-scroll-line aria-hidden className="absolute inset-x-6 top-0 h-0.5 bg-gradient-to-r from-primary via-primary/40 to-transparent md:inset-x-14" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-sm font-medium text-primary">
              <MapPin className="h-4 w-4" />
              Cobertura por localidad
            </span>
            <h2 className="mt-4 max-w-xl text-balance text-3xl font-bold tracking-tight text-secondary md:text-4xl">
              Encuentra el plan perfecto en tu localidad
            </h2>
            <p className="mt-3 max-w-lg text-pretty text-lg text-muted-foreground">
              Explora nuestro mapa interactivo del Ecuador y descubre las velocidades y precios
              en Gualaquiza y San Carlos de las Minas.
            </p>
          </Reveal>
          <Reveal delay={0.15} direction="left">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[var(--brand-red-dark)]"
              >
                <WhatsAppGlyph className="h-5 w-5" />
                Contrata ahora
              </a>
              <Link
                href="/planes"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-secondary bg-background px-7 py-4 text-base font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
              >
                Explorar el mapa
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
