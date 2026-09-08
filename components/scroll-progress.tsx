'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, useGSAP } from '@/lib/gsap'

export function ScrollProgress() {
  const line = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(line.current, { scaleX: 0 }, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.2, invalidateOnRefresh: true },
      })
    })
    return () => media.revert()
  }, { scope: line, dependencies: [pathname], revertOnUpdate: true })

  return <div ref={line} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary" />
}
