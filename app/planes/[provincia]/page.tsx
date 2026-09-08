import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, MapPin, MessageCircle, Wifi } from 'lucide-react'

import { ScrollScene } from '@/components/scroll-scene'
import { JsonLd } from '@/components/seo/json-ld'
import {
  buildProvinceKeywords,
  buildProvinceMetaDescription,
  getProvincePageBySlug,
  getProvincePages,
} from '@/lib/plan-pages'
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProvinceOfferCatalogJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo'
import { whatsappUrl } from '@/lib/site-config'

type ProvincePageProps = {
  params: Promise<{ provincia: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getProvincePages().map((page) => ({ provincia: page.provinceSlug }))
}

export async function generateMetadata({ params }: ProvincePageProps): Promise<Metadata> {
  const { provincia } = await params
  const page = getProvincePageBySlug(provincia)

  if (!page) {
    return buildPageMetadata({
      title: 'Provincia sin cobertura disponible',
      description: 'Consulta las provincias con planes de internet Frannet disponibles.',
      path: `/planes/${provincia}`,
      noIndex: true,
    })
  }

  const description = buildProvinceMetaDescription(page)

  return buildPageMetadata({
    title: `Planes de internet en ${page.province.label} - ${page.province.locality}`,
    description,
    path: page.path,
    keywords: buildProvinceKeywords(page),
    images: [
      {
        url: `${page.path}/opengraph-image`,
        alt: `Planes de internet Frannet en ${page.province.label} - ${page.province.locality}`,
      },
    ],
  })
}

export default async function ProvincePlansPage({ params }: ProvincePageProps) {
  const { provincia } = await params
  const page = getProvincePageBySlug(provincia)

  if (!page) notFound()

  const description = buildProvinceMetaDescription(page)

  return (
    <ScrollScene className="pt-24 md:pt-32">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Planes', path: '/planes' },
            { name: page.province.label, path: page.path },
          ]),
          buildWebPageJsonLd(
            `Planes de internet en ${page.province.label} - ${page.province.locality}`,
            description,
            page.path,
          ),
          buildProvinceOfferCatalogJsonLd(page),
        ]}
      />

      <section className="relative overflow-hidden brand-panel bg-secondary text-secondary-foreground">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(237,28,36,0.24),transparent_38%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
          <nav aria-label="Migas de pan" className="text-sm text-secondary-foreground/65">
            <Link href="/" className="hover:text-primary">
              Inicio
            </Link>{' '}
            <span aria-hidden>/</span>{' '}
            <Link href="/planes" className="hover:text-primary">
              Planes
            </Link>{' '}
            <span aria-hidden>/</span> <span>{page.province.label} - {page.province.locality}</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <MapPin className="h-4 w-4" aria-hidden />
              Fibra óptica en {page.province.region}
            </p>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight md:text-6xl">
              Planes de internet en {page.province.label} - {page.province.locality}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-secondary-foreground/75">
              Compara velocidades y precios de Frannet para contratar internet de fibra óptica en{' '}
              {page.province.label} - {page.province.locality}. Consulta disponibilidad exacta en {page.province.locality} y tu
              sector antes de agendar la instalación.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Cobertura local</p>
          <h2 data-scroll-reveal className="mt-3 text-3xl font-bold tracking-tight text-secondary md:text-4xl">
            Internet para hogares y negocios de {page.province.label} - {page.province.locality}
          </h2>
          <p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">
            {page.seo.localIntro}
          </p>
          <p className="mt-3 leading-7 text-muted-foreground">{page.seo.coverageNote}</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {page.plans.map(({ plan, path }) => (
            <article data-scroll-reveal="card"
              key={path}
              className={`relative flex h-full flex-col rounded-3xl border p-6 ${
                plan.highlight ? 'border-primary bg-accent' : 'border-border bg-card'
              }`}
            >
              {plan.highlight ? (
                <span className="absolute right-5 top-5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Más popular
                </span>
              ) : null}
              <Wifi className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-5 text-xl font-bold text-secondary">
                {plan.name} {plan.speed} Mbps
              </h3>
              <p className="mt-2 text-3xl font-extrabold text-primary">
                ${plan.price}
                <span className="text-sm font-medium text-muted-foreground"> / mes</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-2 text-sm text-foreground/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {perk}
                  </li>
                ))}
              </ul>
              <Link
                href={path}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition hover:bg-primary"
              >
                Ver plan en {page.province.label} - {page.province.locality}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1fr_auto] md:items-center md:px-6">
          <div>
            <h2 data-scroll-reveal className="text-3xl font-bold tracking-tight text-secondary">
              Confirma cobertura en {page.province.locality}
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
              Comparte tu sector por WhatsApp y el equipo de Frannet verificará factibilidad,
              instalación y el plan recomendado para tu hogar o negocio.
            </p>
          </div>
          <a
            href={whatsappUrl(
              `Hola Frannet, quiero verificar cobertura de fibra óptica en ${page.province.label} - ${page.province.locality}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition hover:brightness-95"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            Consultar cobertura
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 text-sm leading-7 text-muted-foreground md:px-6">
        <h2 data-scroll-reveal className="text-2xl font-bold text-secondary">Información antes de contratar</h2>
        <p className="mt-4">
          Los precios y beneficios publicados corresponden a la oferta configurada para{' '}
          {page.province.label} - {page.province.locality}. La disponibilidad final depende de la dirección y de la evaluación
          técnica. Revisa también los{' '}
          <Link href="/terminos" className="font-semibold text-primary hover:underline">
            términos del servicio
          </Link>{' '}
          y la información oficial sobre telecomunicaciones en{' '}
          <a
            href="https://www.arcotel.gob.ec"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            ARCOTEL
          </a>
          .
        </p>
      </section>
    </ScrollScene>
  )
}
