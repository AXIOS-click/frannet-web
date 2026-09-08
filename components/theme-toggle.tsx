'use client'

import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

const storageKey = 'frannet-theme'

export function ThemeToggle() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const syncTheme = () => {
      let saved: string | null = null
      try { saved = localStorage.getItem(storageKey) } catch { /* Storage may be disabled. */ }
      document.documentElement.dataset.theme =
        saved === 'light' || saved === 'dark' ? saved : media.matches ? 'dark' : 'light'
    }
    media.addEventListener('change', syncTheme)
    window.addEventListener('storage', syncTheme)
    return () => {
      media.removeEventListener('change', syncTheme)
      window.removeEventListener('storage', syncTheme)
    }
  }, [])

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(storageKey, theme) } catch { /* The toggle still works without storage. */ }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <Moon className="h-5 w-5 dark:hidden" aria-hidden />
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">Activar modo oscuro</span>
      <span className="sr-only hidden dark:block">Activar modo claro</span>
    </button>
  )
}
