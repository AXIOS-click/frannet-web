'use client'

import { getImageProps } from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { GlobeCanvas } from './home/hero-globe'

type Fly = { x: number; y: number; scale: number }

export function IntroReveal() {
  const reduce = useReducedMotion()
  // Only play the intro once per browser session.
  const [show, setShow] = useState(false)
  const [fly, setFly] = useState<Fly | null>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const { props: logoImageProps } = getImageProps({
    src: '/brand/frannet-icon.png',
    alt: 'Frannet',
    width: 830,
    height: 855,
    sizes: '96px',
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (sessionStorage.getItem('frannet_intro_seen')) return
      sessionStorage.setItem('frannet_intro_seen', '1')
    }
    setShow(true)

    if (reduce) {
      const t = setTimeout(() => setShow(false), 400)
      return () => clearTimeout(t)
    }

    // After a brief greeting, measure the header logo and fly to it.
    const startFly = setTimeout(() => {
      const target = document.querySelector('[data-brand-logo]') as HTMLElement | null
      const logo = logoRef.current
      if (target && logo) {
        const t = target.getBoundingClientRect()
        const l = logo.getBoundingClientRect()
        const logoCx = l.left + l.width / 2
        const logoCy = l.top + l.height / 2
        const targetCx = t.left + t.width / 2
        const targetCy = t.top + t.height / 2
        setFly({
          x: targetCx - logoCx,
          y: targetCy - logoCy,
          scale: t.height / l.height,
        })
      } else {
        setFly({ x: 0, y: -window.innerHeight / 2 + 48, scale: 0.4 })
      }
    }, 1300)

    // Whole intro finishes in ~2 seconds.
    const end = setTimeout(() => setShow(false), 2000)
    return () => {
      clearTimeout(startFly)
      clearTimeout(end)
    }
  }, [reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          {/* White base that dissolves as the logo flies up */}
          <motion.div
            className="absolute inset-0 bg-background"
            animate={{ opacity: fly ? 0 : 1 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />

          {/* 3D connected-world backdrop */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: fly ? 0 : 0.6, scale: fly ? 1.25 : 1 }}
            transition={{ duration: fly ? 0.6 : 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-[130vmin] w-[130vmin]">
              <GlobeCanvas />
            </div>
          </motion.div>

          {/* Greeting + logo */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center">
            <motion.img
              ref={logoRef}
              src={logoImageProps.src}
              srcSet={logoImageProps.srcSet}
              sizes={logoImageProps.sizes}
              width={logoImageProps.width}
              height={logoImageProps.height}
              alt={logoImageProps.alt}
              className="h-20 w-auto md:h-24"
              initial={{ scale: 0.6, opacity: 0, y: 8 }}
              animate={
                fly
                  ? { x: fly.x, y: fly.y, scale: fly.scale, opacity: 1 }
                  : { x: 0, y: 0, scale: 1, opacity: 1 }
              }
              transition={
                fly
                  ? { duration: 0.6, ease: [0.65, 0, 0.35, 1] }
                  : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
              }
            />

            <motion.p
              className="max-w-md text-balance font-sans text-xl font-semibold text-secondary md:text-3xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: fly ? 0 : 1, y: fly ? -8 : 0 }}
              transition={{
                duration: fly ? 0.3 : 0.6,
                delay: fly ? 0 : 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Conectando a <span className="text-primary">Ecuador</span> con el mundo
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
