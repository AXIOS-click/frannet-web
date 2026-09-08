'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/** Opt-in scroll effects. Nested scenes own their own elements and cleanup. */
export function ScrollScene({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const scope = root.current
    if (!scope) return
    const media = gsap.matchMedia()
    media.add({
      desktop: '(min-width: 768px)',
      mobile: '(max-width: 767px)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, (context) => {
      if (context.conditions?.reduce) return
      const desktop = context.conditions?.desktop
      const owned = (selector: string) => Array.from(scope.querySelectorAll<HTMLElement>(selector))
        .filter((element) => element.closest('[data-scroll-scene]') === scope)
      const entrances = new Map<HTMLElement, gsap.core.Tween>()

      owned('[data-scroll-reveal]').forEach((element) => {
        // Back navigation or an anchor may restore a position beyond this element.
        if (element.getBoundingClientRect().bottom <= 0) return
        const card = element.dataset.scrollReveal === 'card'
        const tween = gsap.fromTo(element, {
          opacity: 0,
          y: desktop ? (card ? 64 : 40) : 24,
          scale: card ? 0.96 : 1,
          rotationX: card && desktop ? 5 : 0,
          transformPerspective: 1000,
        }, {
          opacity: 1, y: 0, scale: 1, rotationX: 0,
          duration: card ? 0.9 : 0.75,
          delay: desktop ? Number(element.dataset.scrollDelay || 0) : 0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            once: true,
          },
        })
        entrances.set(element, tween)
      })

      owned('[data-scroll-drift]').forEach((element) => {
        const distance = Number(element.dataset.scrollDrift) * (desktop ? 1 : 0.3)
        gsap.fromTo(element, { y: -distance }, {
          y: distance,
          ease: 'none',
          scrollTrigger: {
            trigger: element.closest('section') || scope,
            start: 'top bottom', end: 'bottom top', scrub: 0.8,
          },
        })
      })

      owned('[data-scroll-line]').forEach((element) => {
        gsap.fromTo(element, { scaleX: 0, transformOrigin: 'left center' }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: {
            trigger: element.closest('section') || scope,
            start: 'top 85%', end: 'center 55%', scrub: 0.6,
          },
        })
      })

      // Keyboard navigation must never land inside a still-transparent card.
      const onFocus = (event: FocusEvent) => {
        entrances.forEach((tween, element) => {
          if (element.contains(event.target as Node)) tween.progress(1)
        })
      }
      scope.addEventListener('focusin', onFocus)
      return () => scope.removeEventListener('focusin', onFocus)
    })

    // Fonts and restored route content can change trigger positions after mount.
    let disposed = false
    document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, { scope: root })

  return <div ref={root} data-scroll-scene className={className}>{children}</div>
}
