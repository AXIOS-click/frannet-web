import type { Metadata } from 'next'
import Link from 'next/link'
import { PlanesExplorer } from '@/components/planes/planes-explorer'
import { ScrollScene } from '@/components/scroll-scene'
import { Reveal } from '@/components/reveal'
import { JsonLd } from '@/components/seo/json-ld'
import { getProvincePages } from '@/lib/plan-pages'
import { buildBreadcrumbJsonLd, buildPageMetadata, buildWebPageJsonLd } from '@/lib/seo'

const plansTitle = 'Planes de internet por localidad en Ecuador'
const plansDescription =
  'Compara planes de internet de fibra óptica Frannet por localidad: 300, 400 y 500 Mbps desde $20/mes en Gualaquiza y San Carlos de las Minas.'

export const metadata: Metadata = buildPageMetadata({
  title: plansTitle,
  description: plansDescription,
  path: '/planes',
  keywords: [
    'planes de internet por localidad',
    'internet fibra óptica Ecuador precios',
    'cobertura internet Frannet',
    'planes WiFi hogar Ecuador',
  ],
})

export default function PlanesPage() {
  const provincePages = getProvincePages()

  return (
    <ScrollScene className="pt-24 md:pt-32">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Planes', path: '/planes' },
          ]),
          buildWebPageJsonLd(plansTitle, plansDescription, '/planes'),
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Cobertura en Ecuador
          </p>
          <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-secondary md:text-5xl">
            Planes de internet por localidad
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Elige Gualaquiza o San Carlos de las Minas y compara los mismos precios y
            beneficios: 300 Mbps por $20, 400 Mbps por $25 y 500 Mbps por $30 al mes.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <PlanesExplorer />
      </section>

      <section className="border-t border-border bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-secondary">
            Páginas de cobertura local Frannet
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Consulta información específica de cada localidad, compara sus planes y verifica la
            disponibilidad de instalación en tu sector.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {provincePages.map((page) => (
              <li key={page.path} data-scroll-reveal="card">
                <Link
                  href={page.path}
                  className="block rounded-2xl border border-border bg-background p-5 transition hover:border-primary"
                >
                  <h3 className="text-lg font-bold text-secondary">
                    Internet en {page.province.label} - {page.province.locality}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Ver {page.plans.length} planes disponibles · Localidad: {page.province.locality}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ScrollScene>
  )
}
