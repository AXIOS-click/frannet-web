import Link from 'next/link'
import { Gauge, Shield, MapPin, FileText, ExternalLink, Phone, Mail, MapPinned } from 'lucide-react'

const linkGroups = [
  {
    title: 'Navegación',
    links: [
      { label: 'Inicio', href: '/', external: false },
      { label: 'Planes', href: '/planes', external: false, icon: MapPin },
      { label: 'Seguridad', href: '/seguridad', external: false, icon: Shield },
      { label: 'Términos y condiciones', href: '/terminos', external: false, icon: FileText },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Velocidad', href: 'https://fast.com', external: true, icon: Gauge },
      { label: 'ARCOTEL', href: 'https://www.arcotel.gob.ec', external: true, icon: ExternalLink },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/brand/frannet-icon.png" alt="" aria-hidden className="h-9 w-auto" />
              <span className="flex flex-col leading-none">
                <span className="font-sans text-2xl font-extrabold tracking-tight text-secondary-foreground">
                  Frann<span className="text-primary">e</span>t
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-secondary-foreground/50">
                  Te conectamos al mundo
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
              Te conectamos al mundo. Internet de fibra óptica de alta velocidad para todas las
              provincias del Ecuador.
            </p>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/50">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => {
                  const Icon = 'icon' in link ? link.icon : undefined
                  return (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-sm text-secondary-foreground/75 transition-colors hover:text-primary"
                        >
                          {Icon && <Icon className="h-4 w-4" />}
                          {link.label}
                          <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-2 text-sm text-secondary-foreground/75 transition-colors hover:text-primary"
                        >
                          {Icon && <Icon className="h-4 w-4" />}
                          {link.label}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/50">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/75">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>1800 FRANNET</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>hola@frannet.ec</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPinned className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Ecuador · Cobertura nacional</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-secondary-foreground/60 md:flex-row">
          <p>© {new Date().getFullYear()} Frannet. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link href="/terminos" className="transition-colors hover:text-primary">
              Términos y condiciones
            </Link>
            <span aria-hidden className="h-1 w-1 rounded-full bg-white/30" />
            <Link href="/seguridad" className="transition-colors hover:text-primary">
              Seguridad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
