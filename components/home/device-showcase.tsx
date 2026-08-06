'use client'

import { useRef } from 'react'
import { Play, Tv, Wifi, Zap } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

const screenTiles = [
  { title: 'Cine 4K', tone: 'primary' },
  { title: 'Deportes', tone: 'dark' },
  { title: 'Series', tone: 'dark' },
  { title: 'Noticias', tone: 'primary' },
  { title: 'Kids', tone: 'dark' },
  { title: 'Música', tone: 'primary' },
]

const floatingChannels = [
  { label: 'HD 4K', top: '4%', left: '0%' },
  { label: 'Deportes', top: '18%', right: '0%' },
  { label: 'Cine', bottom: '32%', left: '-2%' },
  { label: 'En vivo', bottom: '6%', right: '2%' },
]

export function DeviceShowcase() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        gsap.set('[data-anim]', { opacity: 1, clearProps: 'transform' })
        return
      }

      // start hidden to avoid a static flash before the trigger fires
      gsap.set('[data-anim="laptop"]', { opacity: 0 })
      gsap.set('[data-anim="phone"]', { opacity: 0 })
      gsap.set('[data-anim="tile"]', { opacity: 0 })
      gsap.set('[data-anim="chip"]', { opacity: 0 })
      gsap.set('[data-anim="glow"]', { opacity: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
          once: true,
        },
      })

      // 1) Laptop lid opens from the hinge (folded flat -> upright)
      tl.fromTo(
        '[data-anim="laptop"]',
        { opacity: 0, rotateX: -92, y: 40, transformOrigin: 'bottom center' },
        { opacity: 1, rotateX: 0, y: 0, duration: 1, ease: 'power4.out' },
      )
        // 2) Screen "powers on" with a quick brand flash
        .fromTo(
          '[data-anim="glow"]',
          { opacity: 0 },
          { opacity: 0.9, duration: 0.18, ease: 'power1.in' },
          '-=0.25',
        )
        .to('[data-anim="glow"]', { opacity: 0, duration: 0.6, ease: 'power2.out' })
        // 3) Streaming tiles cascade in with depth
        .fromTo(
          '[data-anim="tile"]',
          { opacity: 0, y: 28, scale: 0.6, rotateX: -40 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            stagger: { each: 0.06, from: 'start' },
            duration: 0.55,
            ease: 'back.out(1.7)',
          },
          '-=0.7',
        )
        // 4) Phone swings in from the corner
        .fromTo(
          '[data-anim="phone"]',
          { opacity: 0, x: 90, y: 50, rotate: 14, scale: 0.85 },
          { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 0.7, ease: 'back.out(1.4)' },
          '-=0.65',
        )
        // 5) Floating channel chips pop
        .fromTo(
          '[data-anim="chip"]',
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(2.2)' },
          '-=0.4',
        )

      // Gentle continuous float on the whole device cluster
      gsap.to('[data-float]', {
        y: -10,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      // Subtle parallax while scrolling through the section
      gsap.to('[data-parallax]', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      return () => ScrollTrigger.getAll().forEach((t) => t.kill())
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative overflow-hidden bg-background py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:grid-cols-2 md:px-6">
        {/* Copy */}
        <div data-anim="copy" className="order-2 md:order-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">
            <Tv className="h-4 w-4" />
            Entretenimiento sin límites
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-secondary md:text-4xl">
            Mira <span className="brand-gradient-text">todo lo que quieras</span>, en cualquier
            pantalla
          </h2>
          <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Series, deportes, cine y TV en vivo en 4K, sin cortes ni buffering. La fibra de Frannet
            te da la velocidad para disfrutar en la tele, el compu y el celular al mismo tiempo.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              { icon: Zap, text: 'Streaming 4K sin buffering' },
              { icon: Wifi, text: 'Conecta todos tus dispositivos' },
              { icon: Play, text: 'Miles de canales y contenido on-demand' },
            ].map((f) => (
              <li key={f.text} className="flex items-center gap-3 text-secondary">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                  <f.icon className="h-4 w-4" />
                </span>
                <span className="text-[15px] font-medium">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Devices */}
        <div className="order-1 md:order-2">
          <div
            data-parallax
            className="relative mx-auto w-full max-w-[300px] px-2 sm:max-w-[360px] sm:px-0 md:max-w-[440px]"
            style={{ perspective: '1200px' }}
          >
            <div data-float className="relative">
              {/* Laptop */}
              <div data-anim="laptop" className="relative z-10 origin-bottom">
                <div className="rounded-t-2xl border border-secondary/15 bg-secondary p-2.5 shadow-[0_30px_70px_-30px_rgba(8,25,35,0.55)]">
                  <div className="relative overflow-hidden rounded-lg bg-background">
                    {/* power-on flash */}
                    <div
                      data-anim="glow"
                      aria-hidden
                      className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-primary/80 via-primary/40 to-transparent"
                    />
                    {/* screen top bar */}
                    <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
                      <span className="h-2 w-2 rounded-full bg-primary/70" />
                      <span className="h-2 w-2 rounded-full bg-secondary/30" />
                      <span className="h-2 w-2 rounded-full bg-secondary/30" />
                      <span className="ml-auto text-[9px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Frannet TV
                      </span>
                    </div>
                    {/* streaming grid */}
                    <div className="grid grid-cols-3 gap-2 p-3">
                      {screenTiles.map((t) => (
                        <div
                          key={t.title}
                          data-anim="tile"
                          className={`flex aspect-video items-end rounded-md p-1.5 text-[8px] font-bold ${
                            t.tone === 'primary'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-accent text-secondary'
                          }`}
                        >
                          {t.title}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* base */}
                <div className="mx-auto h-3 w-[112%] -translate-x-[5%] rounded-b-xl bg-secondary shadow-lg" />
                <div className="mx-auto h-1 w-[70%] rounded-b-lg bg-secondary/60" />
              </div>

              {/* Phone */}
              <div
                data-anim="phone"
                className="absolute -bottom-6 right-0 z-20 w-[30%] origin-bottom-right md:-right-6"
              >
                <div className="rounded-[1.4rem] border-[3px] border-secondary bg-secondary p-1 shadow-[0_20px_45px_-20px_rgba(8,25,35,0.6)]">
                  <div className="overflow-hidden rounded-[1.1rem] bg-background">
                    <div className="relative aspect-[9/19] p-1.5">
                      <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-secondary/30" />
                      <div className="flex aspect-video items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <Play className="h-4 w-4" fill="currentColor" />
                      </div>
                      <div className="mt-1.5 space-y-1">
                        <div className="h-2 w-full rounded-full bg-accent" />
                        <div className="h-2 w-3/4 rounded-full bg-accent" />
                        <div className="mt-2 grid grid-cols-2 gap-1">
                          <div className="aspect-video rounded bg-accent" />
                          <div className="aspect-video rounded bg-primary/20" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating channel chips */}
              {floatingChannels.map((c) => (
                <span
                  key={c.label}
                  data-anim="chip"
                  className="absolute z-30 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-secondary shadow-md"
                  style={{
                    top: c.top,
                    bottom: c.bottom,
                    left: c.left,
                    right: c.right,
                  }}
                >
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle" />
                  {c.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
