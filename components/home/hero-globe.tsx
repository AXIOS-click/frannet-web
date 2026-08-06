'use client'

import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'
import { motion, useReducedMotion } from 'motion/react'

// Ecuador + global city markers (lat, lng)
const CITY_MARKERS: { location: [number, number]; size: number }[] = [
  { location: [-0.18, -78.47], size: 0.1 }, // Quito
  { location: [-2.17, -79.92], size: 0.07 }, // Guayaquil
  { location: [40.71, -74.01], size: 0.05 }, // New York
  { location: [51.5, -0.12], size: 0.05 }, // London
  { location: [35.68, 139.69], size: 0.05 }, // Tokyo
  { location: [-23.55, -46.63], size: 0.05 }, // São Paulo
  { location: [37.77, -122.42], size: 0.05 }, // San Francisco
  { location: [1.35, 103.82], size: 0.05 }, // Singapore
]

// Orbiting "satellites": each has a latitude band, angular speed and phase.
const SATELLITES = [
  { lat: 18, speed: 0.6, phase: 0, size: 0.045 },
  { lat: -12, speed: -0.45, phase: 2.1, size: 0.05 },
  { lat: 42, speed: 0.35, phase: 4.0, size: 0.04 },
  { lat: -34, speed: 0.5, phase: 1.2, size: 0.045 },
]

const NAVY: [number, number, number] = [0.09, 0.16, 0.22]
const RED: [number, number, number] = [0.93, 0.11, 0.14]

/**
 * cobe globe: auto-rotating, non-interactive (no pointer control),
 * with animated satellite markers orbiting the earth.
 */
function CobeGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let phi = 0
    let width = 0
    let frame = 0
    const start = performance.now()

    const onResize = () => {
      if (canvas) width = canvas.offsetWidth
    }
    window.addEventListener('resize', onResize)
    onResize()

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(2, window.devicePixelRatio || 1),
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.28,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 5,
      baseColor: NAVY,
      markerColor: RED,
      glowColor: [0.82, 0.86, 0.9],
      opacity: 0.92,
      markerElevation: 0.06,
      markers: CITY_MARKERS,
    })

    const render = () => {
      const t = (performance.now() - start) / 1000

      // Auto-rotate (disabled if the user prefers reduced motion).
      if (!reduce) phi += 0.004

      // Animate satellites orbiting the globe.
      const satMarkers = SATELLITES.map((s) => {
        const lng = (((s.speed * t + s.phase) * 57.2958) % 360) - 180
        const lat = s.lat + Math.sin(t * 0.8 + s.phase) * 6
        return { location: [lat, lng] as [number, number], size: s.size }
      })

      globe.update({
        phi,
        theta: 0.28,
        width: width * 2,
        height: width * 2,
        markers: [...CITY_MARKERS, ...satMarkers],
      })
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)

    // fade the canvas in once it starts drawing
    const reveal = setTimeout(() => {
      if (canvas) canvas.style.opacity = '1'
    }, 120)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(reveal)
      window.removeEventListener('resize', onResize)
      globe.destroy()
    }
  }, [reduce])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        aspectRatio: '1',
        contain: 'layout paint size',
        opacity: 0,
        transition: 'opacity 1s ease',
      }}
      aria-hidden
    />
  )
}

/** Raw globe canvas, used by the intro overlay. */
export function GlobeCanvas({ className }: { className?: string }) {
  return <CobeGlobe className={className} />
}

/** Hero globe (no center logo, auto-rotating). */
export function HeroGlobe() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
      aria-hidden
    >
      <CobeGlobe />
    </motion.div>
  )
}
