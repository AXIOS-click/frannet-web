'use client'

import { useEffect, useRef, useState } from 'react'
import { Radio, Play, Tv } from 'lucide-react'
import { animate, stagger, utils, createTimeline } from 'animejs'

type Channel = { name: string; num: string; tag: string }

const CHANNELS: Channel[] = [
  { name: 'CineMax', num: '101', tag: 'Películas' },
  { name: 'GolTV', num: '204', tag: 'Deportes' },
  { name: 'Series+', num: '312', tag: 'Series' },
  { name: 'Noticias 24', num: '008', tag: 'En vivo' },
  { name: 'Kids Land', num: '415', tag: 'Infantil' },
  { name: 'Docu World', num: '520', tag: 'Cultura' },
  { name: 'Music Hits', num: '630', tag: 'Música' },
  { name: 'Premier HD', num: '210', tag: 'Fútbol' },
  { name: 'Estreno 4K', num: '110', tag: 'Cine' },
  { name: 'Novela TV', num: '318', tag: 'Drama' },
  { name: 'Planeta', num: '525', tag: 'Naturaleza' },
  { name: 'Ritmo', num: '635', tag: 'Latino' },
]

export function ChannelsMarquee() {
  const root = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Auto-rotate the featured channel spotlight
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % CHANNELS.length), 2600)
    return () => clearInterval(id)
  }, [])

  // Entrance animations (anime.js), fired once when the section enters view
  useEffect(() => {
    const section = root.current
    const cards = gridRef.current?.querySelectorAll('[data-channel]')
    const heads = section?.querySelectorAll('[data-ch-head]')
    if (!section || !cards || cards.length === 0 || !heads) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // With reduced motion (or no IntersectionObserver), everything stays visible.
    if (reduce || typeof IntersectionObserver === 'undefined') {
      utils.set(heads, { opacity: 1, translateY: 0 })
      utils.set(cards, { opacity: 1, translateY: 0, scale: 1 })
      return
    }

    // Hidden until revealed
    utils.set(heads, { opacity: 0, translateY: 24 })
    utils.set(cards, { opacity: 0, translateY: 40, scale: 0.9 })

    let played = false
    const play = () => {
      if (played) return
      played = true
      animate(heads, {
        opacity: [0, 1],
        translateY: [24, 0],
        delay: stagger(90),
        duration: 700,
        ease: 'out(3)',
      })
      animate(cards, {
        opacity: [0, 1],
        translateY: [40, 0],
        scale: [0.9, 1],
        delay: stagger(55, { grid: [4, 3], from: 'center' }),
        duration: 720,
        ease: 'outBack(1.5)',
      })
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            play()
            io.disconnect()
          }
        }
      },
      { threshold: 0.15 },
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  // Featured spotlight pulse whenever the active channel changes
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const tl = createTimeline()
    tl.add('[data-spotlight-num]', {
      scale: [0.8, 1],
      opacity: [0, 1],
      duration: 500,
      ease: 'outBack(2)',
    }).add(
      '[data-spotlight-text]',
      { opacity: [0, 1], translateX: [-12, 0], duration: 450, ease: 'out(3)' },
      '-=350',
    )
    return () => {
      tl.revert()
    }
  }, [active])

  const hoverIn = (e: React.MouseEvent<HTMLButtonElement>) => {
    animate(e.currentTarget, { scale: 1.06, duration: 300, ease: 'out(3)' })
    const badge = e.currentTarget.querySelector('[data-badge]')
    if (badge) animate(badge, { rotate: [0, -8, 0], duration: 450, ease: 'inOut(3)' })
  }
  const hoverOut = (e: React.MouseEvent<HTMLButtonElement>) => {
    animate(e.currentTarget, { scale: 1, duration: 300, ease: 'out(3)' })
  }

  const featured = CHANNELS[active]

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-secondary py-16 text-secondary-foreground md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 text-center">
          <span
            data-ch-head
            className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary"
          >
            <Radio className="h-4 w-4" />
            Cientos de canales
          </span>
          <h2 data-ch-head className="mt-4 text-balance text-3xl font-bold md:text-4xl">
            De todo, a máxima velocidad
          </h2>
          <p
            data-ch-head
            className="mx-auto mt-3 max-w-lg text-pretty text-secondary-foreground/70"
          >
            Deportes, cine, series y TV en vivo fluyendo sin cortes gracias a la fibra Frannet.
          </p>
        </div>

        {/* Featured spotlight */}
        <div
          data-ch-head
          className="mx-auto mb-8 flex max-w-2xl items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-primary/20 to-transparent p-4 md:p-5"
        >
          <span className="relative flex h-16 w-16 flex-none items-center justify-center rounded-xl bg-primary text-2xl font-extrabold text-primary-foreground md:h-20 md:w-20 md:text-3xl">
            <span key={active} data-spotlight-num>
              {featured.num}
            </span>
            <span className="absolute -right-1 -top-1 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-primary ring-2 ring-secondary" />
            </span>
          </span>
          <span key={active} data-spotlight-text className="min-w-0">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Play className="h-3 w-3 fill-current" />
              En vivo ahora
            </span>
            <span className="mt-0.5 block truncate text-xl font-bold md:text-2xl">
              {featured.name}
            </span>
            <span className="block text-sm text-secondary-foreground/60">{featured.tag}</span>
          </span>
          <Tv className="ml-auto hidden h-8 w-8 flex-none text-secondary-foreground/30 sm:block" />
        </div>

        {/* Interactive channel grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4"
        >
          {CHANNELS.map((ch, i) => {
            const isActive = i === active
            return (
              <button
                key={ch.name}
                data-channel
                type="button"
                onMouseEnter={hoverIn}
                onMouseLeave={hoverOut}
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                aria-label={`Ver ${ch.name}`}
                className={`group flex items-center gap-3 rounded-xl border p-3 text-left transition-colors will-change-transform ${
                  isActive
                    ? 'border-primary bg-primary/10'
                    : 'border-white/10 bg-white/5 hover:border-primary/50'
                }`}
              >
                <span
                  data-badge
                  className={`flex h-10 w-10 flex-none items-center justify-center rounded-lg text-sm font-extrabold transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-white/10 text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground'
                  }`}
                >
                  {ch.num}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-secondary-foreground">
                    {ch.name}
                  </span>
                  <span className="block truncate text-xs text-secondary-foreground/60">
                    {ch.tag}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
