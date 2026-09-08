import type { Metadata } from 'next'
import { ShieldCheck, Lock, Wifi, KeyRound, AlertTriangle, Eye } from 'lucide-react'
import { FaqAccordion, type FaqItem } from '@/components/faq-accordion'
import { Reveal, RevealGroup, RevealItem } from '@/components/reveal'
import { JsonLd } from '@/components/seo/json-ld'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from '@/lib/seo'
import { emailUrl, phoneUrl, siteConfig } from '@/lib/site-config'

const securityTitle = 'Seguridad para tu red WiFi e internet'
const securityDescription =
  'Protege tu internet Frannet con consejos sobre seguridad WiFi, contraseñas, phishing, control parental y cuidado de tus dispositivos conectados.'

export const metadata: Metadata = buildPageMetadata({
  title: securityTitle,
  description: securityDescription,
  path: '/seguridad',
  keywords: [
    'seguridad WiFi',
    'proteger red de internet',
    'contraseña segura router',
    'evitar phishing Ecuador',
    'seguridad internet Frannet',
  ],
})

const tips = [
  {
    icon: Lock,
    title: 'Contraseña segura',
    desc: 'Usa claves largas con mayúsculas, números y símbolos. Nunca reutilices la misma contraseña.',
  },
  {
    icon: Wifi,
    title: 'Protege tu WiFi',
    desc: 'Cambia la clave por defecto del router y activa el cifrado WPA3 cuando esté disponible.',
  },
  {
    icon: Eye,
    title: 'Cuida tus datos',
    desc: 'Frannet nunca te pedirá tu contraseña por teléfono, correo o redes sociales.',
  },
]

const faqs: FaqItem[] = [
  {
    question: '¿Cómo protejo mi red WiFi doméstica?',
    answer:
      'Cambia la contraseña que viene de fábrica en tu router Frannet por una clave única y robusta, activa el cifrado WPA2/WPA3, oculta o renombra el SSID y desactiva el WPS. Si tienes visitas frecuentes, habilita una red de invitados separada de tus dispositivos personales.',
  },
  {
    question: '¿Frannet me pedirá mis datos o contraseñas?',
    answer:
      'Nunca. Frannet jamás solicitará tu contraseña de WiFi, claves bancarias, códigos de verificación ni datos de tarjetas por teléfono, WhatsApp, correo o redes sociales. Si recibes un mensaje así, se trata de un intento de fraude: no respondas y repórtalo a nuestro soporte oficial.',
  },
  {
    question: '¿Cómo identifico un intento de phishing o estafa?',
    answer:
      'Desconfía de mensajes con urgencia ("tu servicio será cortado hoy"), enlaces acortados o dominios que no terminan en frannet.ec, faltas de ortografía y solicitudes de pago por canales no oficiales. Verifica siempre el remitente y, ante la duda, comunícate directamente con nuestros canales oficiales.',
  },
  {
    question: '¿Qué hago si creo que mi conexión fue comprometida?',
    answer:
      'Cambia de inmediato la contraseña del WiFi y del panel de administración del router, reinicia el equipo, revisa la lista de dispositivos conectados y actualiza el firmware. Luego contacta a soporte Frannet 24/7 para una revisión de tu red y, de ser necesario, el reemplazo del equipo.',
  },
  {
    question: '¿Es seguro usar redes WiFi públicas?',
    answer:
      'Las redes públicas son más vulnerables. Evita realizar transacciones bancarias o ingresar contraseñas sensibles en ellas. Si necesitas usarlas, activa una VPN, verifica que los sitios usen HTTPS y desactiva la conexión automática a redes abiertas en tus dispositivos.',
  },
  {
    question: '¿Cómo mantengo seguros a los menores en casa?',
    answer:
      'Activa el control parental disponible en tu router Frannet para filtrar contenido, define horarios de navegación y conversa con los menores sobre el uso responsable de internet. Puedes solicitar asistencia a nuestro equipo para configurarlo correctamente.',
  },
  {
    question: '¿Cada cuánto debo actualizar el firmware del router?',
    answer:
      'Recomendamos revisar actualizaciones al menos cada tres meses. Los equipos Frannet reciben actualizaciones automáticas de seguridad, pero mantener el firmware al día cierra vulnerabilidades conocidas y mejora el rendimiento de tu red.',
  },
]

export default function SeguridadPage() {
  const contactPhoneUrl = phoneUrl()

  return (
    <div className="pt-24 md:pt-32">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Seguridad', path: '/seguridad' },
          ]),
          buildWebPageJsonLd(securityTitle, securityDescription, '/seguridad'),
          buildFaqJsonLd(faqs),
        ]}
      />
      {/* Hero */}
      <section className="relative overflow-hidden brand-panel bg-secondary text-secondary-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)',
            backgroundSize: '30px 30px',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" />
              Centro de seguridad
            </span>
            <h1 className="mt-4 max-w-2xl text-balance text-4xl font-extrabold tracking-tight md:text-5xl">
              Tu conexión, protegida
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-lg text-secondary-foreground/75">
              Consejos y respuestas clave para que navegues con tranquilidad. La seguridad de tu red
              es una prioridad para Frannet.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quick tips */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <RevealGroup className="grid gap-5 md:grid-cols-3">
          {tips.map((t) => (
            <RevealItem key={t.title}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <t.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-secondary">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-24 md:px-6">
        <Reveal className="mb-8">
          <div className="flex items-center gap-2 text-primary">
            <KeyRound className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Preguntas de seguridad
            </span>
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-secondary md:text-4xl">
            Todo lo que debes saber
          </h2>
        </Reveal>
        <FaqAccordion items={faqs} />

        <Reveal className="mt-10">
          <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-accent p-5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-secondary">
              ¿Detectaste actividad sospechosa o un intento de fraude a nombre de Frannet?
              Repórtalo a nuestro equipo de soporte 24/7 al{' '}
              {contactPhoneUrl ? (
                <a href={contactPhoneUrl} className="font-bold text-primary hover:underline">
                  {siteConfig.contact.phoneDisplay}
                </a>
              ) : (
                <strong>{siteConfig.contact.phoneDisplay}</strong>
              )}{' '}
              o escribe a{' '}
              <a
                href={emailUrl(siteConfig.contact.securityEmail)}
                className="font-bold text-primary hover:underline"
              >
                {siteConfig.contact.securityEmail}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
