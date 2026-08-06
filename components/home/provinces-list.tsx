'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { getAvailableProvinces } from '@/lib/plans'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

export function ProvincesList() {
  const root = useRef<HTMLDivElement>(null)
  const provinces = getAvailableProvinces()

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        gsap.set('[data-prov]', { opacity: 1, y: 0 })
        return
      }
      gsap.from('[data-prov]', {
        opacity: 0,
        y: 16,
        scale: 0.96,
        duration: 0.45,
        ease: 'power2.out',
        stagger: { each: 0.03, from: 'start' },
        scrollTrigger: { trigger: root.current, start: 'top 78%', once: true },
      })
      return () => ScrollTrigger.getAll().forEach((t) => t.kill())
    },
    { scope: root },
  )

  return (
    <section ref={root} className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
      <div className="mb-10 flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">
            <MapPin className="h-4 w-4" />
            Cobertura nacional
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-secondary md:text-4xl">
            Provincias donde estamos disponibles
          </h2>
        </div>
        <Link
          href="/planes"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-[var(--brand-red-dark)]"
        >
          Ver planes por provincia
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {provinces.map((p) => (
          <li
            key={p.key}
            data-prov
            className="group flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-4 transition-colors hover:border-primary hover:bg-accent"
          >
            <span className="flex h-2.5 w-2.5 flex-none">
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              </span>
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-secondary">{p.label}</span>
              <span className="block text-xs text-muted-foreground">{p.capital}</span>
            </span>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              Disponible
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        Ampliando cobertura a más provincias del Ecuador muy pronto.
      </p>
    </section>
  )
}
