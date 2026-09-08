import type { Metadata } from 'next'

import { Hero } from '@/components/home/hero'
import { DeviceShowcase } from '@/components/home/device-showcase'
import { ChannelsMarquee } from '@/components/home/channels-marquee'
import { Features } from '@/components/home/features'
import { SpeedBand } from '@/components/home/speed-band'
import { ProvincesList } from '@/components/home/provinces-list'
import { CoverageCta } from '@/components/home/coverage-cta'
import { JsonLd } from '@/components/seo/json-ld'
import { buildBreadcrumbJsonLd, buildPageMetadata, buildWebPageJsonLd, getCoverageAreasJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'
import { ScrollScene } from '@/components/scroll-scene'

const homeTitle = 'Frannet: internet de fibra óptica en Ecuador'
const homeDescription =
  'Internet de fibra óptica en Gualaquiza y San Carlos de las Minas. Planes de 300, 400 y 500 Mbps desde $20 al mes, con instalación gratuita.'

export const metadata: Metadata = buildPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: '/',
  keywords: [
    'internet fibra óptica Ecuador',
    'planes de internet Ecuador',
    'internet de alta velocidad',
    'internet para hogares Ecuador',
    'Frannet Ecuador',
  ],
})

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([{ name: 'Inicio', path: '/' }]),
          buildWebPageJsonLd(homeTitle, homeDescription, '/'),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Internet de fibra óptica Frannet',
            description: homeDescription,
            serviceType: 'Servicio de internet de fibra óptica',
            provider: { '@id': `${siteConfig.url}#organization` },
            areaServed: getCoverageAreasJsonLd(),
            url: siteConfig.url,
          },
        ]}
      />
      <ScrollScene>
        <Hero />
        <DeviceShowcase />
        <ChannelsMarquee />
        <Features />
        <SpeedBand />
        <ProvincesList />
        <CoverageCta />
      </ScrollScene>
    </>
  )
}
