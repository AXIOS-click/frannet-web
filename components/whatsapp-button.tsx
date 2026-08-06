'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.003 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.257.59 4.46 1.712 6.402L3.2 28.8l6.573-1.717a12.74 12.74 0 0 0 6.23 1.586h.005c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.332-6.635-3.75-9.053A12.72 12.72 0 0 0 16.003 3.2Zm0 23.05h-.004a10.63 10.63 0 0 1-5.41-1.48l-.388-.23-4.02 1.05 1.073-3.92-.253-.402a10.6 10.6 0 0 1-1.626-5.667c0-5.867 4.774-10.64 10.646-10.64 2.843 0 5.515 1.108 7.523 3.118a10.57 10.57 0 0 1 3.117 7.527c0 5.867-4.774 10.64-10.641 10.64Zm5.834-7.968c-.32-.16-1.892-.933-2.185-1.04-.293-.107-.507-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.587-.95-.848-1.592-1.895-1.779-2.215-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.735-.986-2.375-.26-.624-.524-.54-.72-.55l-.613-.011a1.18 1.18 0 0 0-.853.4c-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.146 3.093 1.306 3.307.16.213 2.256 3.445 5.466 4.83.764.33 1.36.527 1.824.674.767.244 1.464.21 2.015.127.615-.092 1.892-.773 2.159-1.52.266-.747.266-1.387.186-1.52-.08-.133-.293-.213-.613-.373Z" />
    </svg>
  )
}

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Appear after the intro reveal has finished.
    const t = setTimeout(() => setVisible(true), 2400)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contáctanos por WhatsApp"
      className="group fixed bottom-5 right-5 z-[90] flex items-center gap-3 md:bottom-7 md:right-7"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={visible ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <span className="pointer-events-none hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-secondary px-0 py-2 text-sm font-medium text-secondary-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:max-w-xs group-hover:px-4 group-hover:opacity-100 md:block">
        {siteConfig.contact.whatsappTooltip}
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition-transform group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
        <WhatsAppGlyph className="relative h-7 w-7" />
      </span>
    </motion.a>
  )
}
