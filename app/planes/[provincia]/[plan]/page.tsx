import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, Gauge, MapPin, MessageCircle, Router, ShieldCheck } from 'lucide-react'

import { ScrollScene } from '@/components/scroll-scene'
import { JsonLd } from '@/components/seo/json-ld'
import {
  buildPlanKeywords,
  buildPlanMetaDescription,
  getProvincePageBySlug,
  getProvincePlanPage,
  getProvincePlanPages,
} from '@/lib/plan-pages'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildPlanServiceJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo'
import { whatsappUrl } from '@/lib/site-config'

type PlanPageProps = {
  params: Promise<{ provincia: string; plan: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getProvincePlanPages().map((page) => ({
    provincia: page.provinceSlug,
    plan: page.planSlug,
  }))
}

export async function generateMetadata({ params }: PlanPageProps): Promise<Metadata> {
  const { provincia, plan } = await params
  const page = getProvincePlanPage(provincia, plan)

  if (!page) {
    return buildPageMetadata({
      title: 'Plan de internet no encontrado',
      description: 'Consulta los planes de internet de fibra óptica disponibles en Frannet.',
      path: `/planes/${provincia}/${plan}`,
      noIndex: true,
    })
  }

  return buildPageMetadata({
    title: `${page.plan.name} ${page.plan.speed} Mbps en ${page.province.label} - ${page.province.locality}`,
    description: buildPlanMetaDescription(page),
    path: page.path,
    keywords: buildPlanKeywords(page),
    images: [
      {
        url: `${page.path}/opengraph-image`,
        alt: `${page.plan.name} de ${page.plan.speed} Mbps en ${page.province.label} - ${page.province.locality}`,
      },
    ],
  })
}

function getPlanFaqs(page: NonNullable<ReturnType<typeof getProvincePlanPage>>) {
  const { plan, province, seo } = page

  return [
    {
      question: `¿Cuánto cuesta el plan ${plan.name} en ${province.label} - ${province.locality}?`,
      answer: `El plan ${plan.name} de ${plan.speed} Mbps está publicado por $${plan.price} al mes en ${province.label} - ${province.locality}. La contratación y cualquier costo aplicable se confirman después de validar la cobertura de la dirección.`,
    },
    {
      question: `¿Hay cobertura de este plan en ${province.locality}?`,
      answer: seo.coverageNote,
    },
    {
      question: `¿Qué incluye el plan de ${plan.speed} Mbps?`,
      answer: `Incluye ${plan.perks.join(', ')}. El equipo de Frannet confirmará las condiciones vigentes al contratar.`,
    },
    {
      question: `¿Para qué sirve una conexión de ${plan.speed} Mbps?`,
      answer: `${seo.connectionUse} La experiencia final puede variar según la red WiFi, los dispositivos y el número de conexiones simultáneas.`,
    },
  ]
}

export default async function LocalPlanPage({ params }: PlanPageProps) {
  const { provincia, plan } = await params
  const page = getProvincePlanPage(provincia, plan)

  if (!page) notFound()

  const provincePage = getProvincePageBySlug(page.provinceSlug)
  const faqs = getPlanFaqs(page)
  const description = buildPlanMetaDescription(page)
  const relatedPlans = provincePage?.plans.filter((item) => item.path !== page.path) ?? []

  return (
    <ScrollScene className="pt-24 md:pt-32">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Planes', path: '/planes' },
            { name: page.province.label, path: `/planes/${page.provinceSlug}` },
            { name: `${page.plan.name} ${page.plan.speed} Mbps`, path: page.path },
          ]),
          buildWebPageJsonLd(
            `${page.plan.name} ${page.plan.speed} Mbps en ${page.province.label} - ${page.province.locality}`,
            description,
            page.path,
          ),
          buildPlanServiceJsonLd(page),
          buildFaqJsonLd(faqs),
        ]}
      />

      <section className="relative overflow-hidden brand-panel bg-secondary text-secondary-foreground">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(237,28,36,0.28),transparent_32%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
          <nav aria-label="Migas de pan" className="text-sm text-secondary-foreground/65">
            <Link href="/planes" className="inline-flex items-center gap-1 hover:text-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Planes
            </Link>{' '}
            <span aria-hidden>/</span>{' '}
            <Link href={`/planes/${page.provinceSlug}`} className="hover:text-primary">
              {page.province.label} - {page.province.locality}
            </Link>{' '}
            <span aria-hidden>/</span> <span>{page.plan.name}</span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.7fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
                <MapPin className="h-4 w-4" aria-hidden />
                Internet en {page.province.label} - {page.province.locality}
              </p>
              <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold tracking-tight md:text-6xl">
                {page.plan.name}: internet de {page.plan.speed} Mbps en {page.province.label} - {page.province.locality}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-secondary-foreground/75">
                Fibra óptica Frannet para conectar tu hogar o negocio en {page.province.label} - {page.province.locality}, con
                una velocidad diseñada para las actividades digitales de todos los días.
              </p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <p className="text-sm font-medium text-secondary-foreground/65">Precio mensual</p>
              <p className="mt-1 text-5xl font-extrabold text-white">
                ${page.plan.price}
                <span className="text-base font-medium text-secondary-foreground/65"> / mes</span>
              </p>
              <p className="mt-3 text-xl font-bold text-primary">{page.plan.speed} Mbps</p>
              <a
                href={whatsappUrl(
                  `Hola Frannet, quiero contratar ${page.plan.name} de ${page.plan.speed} Mbps por $${page.plan.price}/mes en ${page.province.label} - ${page.province.locality}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Detalles del plan
            </p>
            <h2 data-scroll-reveal className="mt-3 text-3xl font-bold tracking-tight text-secondary md:text-4xl">
              Fibra óptica de {page.plan.speed} Mbps para {page.province.label} - {page.province.locality}
            </h2>
            <p className="mt-5 text-pretty leading-8 text-muted-foreground">
              {page.seo.localIntro} {page.seo.connectionUse}
            </p>
            <p className="mt-4 rounded-2xl border border-primary/20 bg-accent p-4 text-sm leading-6 text-secondary">
              {page.seo.coverageNote}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article data-scroll-reveal="card" className="rounded-2xl border border-border bg-card p-6">
              <Gauge className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-secondary">Velocidad del plan</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Hasta {page.plan.speed} Mbps para navegación, contenido, trabajo y estudio en línea.
              </p>
            </article>
            <article data-scroll-reveal="card" className="rounded-2xl border border-border bg-card p-6">
              <Router className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-secondary">Conectividad WiFi</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Equipamiento y beneficios configurados para este plan de internet Frannet.
              </p>
            </article>
            <article data-scroll-reveal="card" className="rounded-2xl border border-border bg-card p-6 sm:col-span-2">
              <ShieldCheck className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-secondary">Beneficios incluidos</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {page.plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-2 text-sm text-foreground/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {perk}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Preguntas frecuentes
          </p>
          <h2 data-scroll-reveal className="mt-3 text-3xl font-bold tracking-tight text-secondary">
            Antes de contratar este plan en {page.province.label} - {page.province.locality}
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <article data-scroll-reveal="card" key={faq.question} className="rounded-2xl border border-border bg-background p-6">
                <h3 className="text-lg font-bold text-secondary">{faq.question}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {relatedPlans.length ? (
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 data-scroll-reveal className="text-3xl font-bold tracking-tight text-secondary">
            Otros planes de internet en {page.province.label} - {page.province.locality}
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {relatedPlans.map((related) => (
              <Link
                key={related.path}
                href={related.path}
                className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary"
              >
                <h3 className="text-xl font-bold text-secondary group-hover:text-primary">
                  {related.plan.name} — {related.plan.speed} Mbps
                </h3>
                <p className="mt-2 text-muted-foreground">
                  ${related.plan.price}/mes · Ver características y cobertura local
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mx-auto max-w-6xl px-4 pb-16 text-sm leading-7 text-muted-foreground md:px-6">
        La instalación está sujeta a factibilidad técnica. Consulta los{' '}
        <Link href="/terminos" className="font-semibold text-primary hover:underline">
          términos y condiciones de Frannet
        </Link>{' '}
        y las disposiciones del regulador ecuatoriano en{' '}
        <a
          href="https://www.arcotel.gob.ec"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:underline"
        >
          ARCOTEL
        </a>
        .
      </div>
    </ScrollScene>
  )
}
