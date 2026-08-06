import type { Metadata } from 'next'
import { PlanesExplorer } from '@/components/planes/planes-explorer'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Planes por provincia | Frannet',
  description:
    'Explora el mapa interactivo del Ecuador y descubre los planes de fibra óptica Frannet disponibles en tu provincia.',
}

export default function PlanesPage() {
  return (
    <div className="pt-24 md:pt-32">
      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Cobertura nacional
          </p>
          <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-secondary md:text-5xl">
            Planes disponibles en tu provincia
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Haz clic en tu provincia dentro del mapa interactivo del Ecuador para ver las
            velocidades y precios de fibra óptica cerca de ti.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <PlanesExplorer />
      </section>
    </div>
  )
}
