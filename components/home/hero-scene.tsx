'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

type FloatingObject = {
  src: string
  alt: string
  /** positioning classes for the wrapper */
  position: string
  /** width classes */
  size: string
  /** parallax strength (higher = moves more with pointer) */
  depth: number
  z: string
  /** float animation tuning */
  floatY: number
  floatDur: number
  spin?: number
}

const OBJECTS: FloatingObject[] = [
  {
    src: '/3d/globe.png',
    alt: 'Conexión global',
    position: 'right-[2%] top-[4%]',
    size: 'w-[27%] max-w-[160px]',
    depth: 30,
    z: 'z-20',
    floatY: 16,
    floatDur: 4.2,
    spin: 6,
  },
  {
    src: '/3d/wifi.png',
    alt: 'Señal WiFi',
    position: 'left-[1%] top-[12%]',
    size: 'w-[20%] max-w-[118px]',
    depth: 42,
    z: 'z-20',
    floatY: 20,
    floatDur: 3.4,
    spin: -5,
  },
  {
    src: '/3d/cube.png',
    alt: 'Red inteligente',
    position: 'left-[26%] top-[-2%]',
    size: 'w-[16%] max-w-[104px]',
    depth: 52,
    z: 'z-30',
    floatY: 22,
    floatDur: 3.8,
    spin: 8,
  },
  {
    src: '/3d/ring.png',
    alt: '',
    position: 'left-[3%] top-[52%]',
    size: 'w-[17%] max-w-[108px]',
    depth: 48,
    z: 'z-10',
    floatY: 24,
    floatDur: 4.6,
    spin: -8,
  },
  {
    src: '/3d/gauge.png',
    alt: 'Alta velocidad',
    position: 'left-[10%] bottom-[2%]',
    size: 'w-[22%] max-w-[132px]',
    depth: 36,
    z: 'z-40',
    floatY: 18,
    floatDur: 3.6,
    spin: 5,
  },
  {
    src: '/3d/phone.png',
    alt: 'Streaming en tu móvil',
    position: 'right-[1%] bottom-[3%]',
    size: 'w-[30%] max-w-[178px]',
    depth: 26,
    z: 'z-40',
    floatY: 14,
    floatDur: 4.0,
    spin: 4,
  },
]

export function HeroScene() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const wrappers = gsap.utils.toArray<HTMLElement>('[data-obj]')
      const centre = root.current?.querySelector('[data-centre]') as HTMLElement | null

      if (reduce) {
        gsap.set([...wrappers, centre].filter(Boolean), { opacity: 1 })
        return
      }

      // Initial hidden state
      gsap.set(centre, { opacity: 0, scale: 0.6, y: 30 })
      gsap.set(wrappers, { opacity: 0 })
      wrappers.forEach((w) => gsap.set(w.querySelector('img'), { scale: 0.3, opacity: 0 }))

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // 1) Centre router lands first with a subtle overshoot
      tl.to(centre, { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.5)' })
        // 2) Objects pop in around it
        .set(wrappers, { opacity: 1 })
        .to(
          wrappers.map((w) => w.querySelector('img')),
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(2)',
            stagger: { each: 0.08, from: 'random' },
          },
          '-=0.4',
        )
        .add(startFloating)

      // Continuous orbital drift + gentle rotation
      function startFloating() {
        // centre bobs
        gsap.to(centre, {
          y: '+=14',
          duration: 3.6,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
        wrappers.forEach((w, i) => {
          const orbit = w.querySelector('[data-orbit]') as HTMLElement
          const img = w.querySelector('img') as HTMLElement
          const fy = Number(w.dataset.floaty)
          const dur = Number(w.dataset.floatdur)
          const spin = Number(w.dataset.spin || 0)
          // Elliptical Lissajous orbit: x and y run on different periods so
          // each icon traces a slow, organic loop instead of only bobbing.
          const dir = i % 2 === 0 ? 1 : -1
          gsap.to(orbit, {
            x: `+=${fy * 1.1 * dir}`,
            duration: dur * 1.25,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          })
          gsap.to(orbit, {
            y: `+=${fy}`,
            duration: dur,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          })
          // Slow full spin keeps the objects alive
          gsap.to(img, {
            rotation: spin ? spin * 2.2 : 6 * dir,
            duration: dur * 2.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          })
        })
      }

      // Pointer parallax (desktop / fine pointer only)
      const fine = window.matchMedia('(pointer: fine)').matches
      if (fine && root.current) {
        const setters = wrappers.map((w) => ({
          x: gsap.quickTo(w, 'x', { duration: 0.6, ease: 'power3.out' }),
          y: gsap.quickTo(w, 'y', { duration: 0.6, ease: 'power3.out' }),
          depth: Number(w.dataset.depth),
        }))
        const centreSetter = centre
          ? {
              x: gsap.quickTo(centre, 'x', { duration: 0.7, ease: 'power3.out' }),
              y: gsap.quickTo(centre, 'y', { duration: 0.7, ease: 'power3.out' }),
            }
          : null

        const onMove = (e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect()
          const nx = (e.clientX - r.left) / r.width - 0.5
          const ny = (e.clientY - r.top) / r.height - 0.5
          setters.forEach((s) => {
            s.x(-nx * s.depth)
            s.y(-ny * s.depth)
          })
          centreSetter?.x(-nx * 14)
          centreSetter?.y(-ny * 14)
        }
        root.current.addEventListener('pointermove', onMove)
        return () => root.current?.removeEventListener('pointermove', onMove)
      }
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[560px]"
    >
      {/* light + floor */}
      <div className="hero-spotlight pointer-events-none absolute inset-0" />
      <div className="hero-floor pointer-events-none absolute inset-x-0 bottom-0 h-1/3" />

      {/* Centre router */}
      <div className="absolute inset-0 grid place-items-center">
        <Image
          data-centre
          src="/images/router-white.png"
          alt="Router blanco de cuatro antenas"
          width={378}
          height={480}
          sizes="(max-width: 768px) 68vw, 378px"
          className="h-auto w-[68%] max-w-[378px] drop-shadow-[0_40px_60px_rgba(8,25,35,0.22)] will-change-transform"
          preload
        />
      </div>

      {/* Orbiting objects */}
      {OBJECTS.map((o, i) => (
        <div
          key={i}
          data-obj
          data-depth={o.depth}
          data-floaty={o.floatY}
          data-floatdur={o.floatDur}
          data-spin={o.spin ?? 0}
          className={`absolute ${o.position} ${o.z} ${o.size} will-change-transform`}
        >
          <div data-orbit className="will-change-transform">
            <Image
              src={o.src || '/placeholder.svg'}
              alt={o.alt}
              width={1024}
              height={1024}
              sizes="(max-width: 768px) 30vw, 178px"
              className="w-full drop-shadow-[0_24px_36px_rgba(8,25,35,0.18)] will-change-transform"
            />
          </div>
        </div>
      ))}
    </div>
  )
}
