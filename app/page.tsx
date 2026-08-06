import type { Metadata } from 'next'

import { Hero } from '@/components/home/hero'
import { DeviceShowcase } from '@/components/home/device-showcase'
import { ChannelsMarquee } from '@/components/home/channels-marquee'
import { Features } from '@/components/home/features'
import { SpeedBand } from '@/components/home/speed-band'
import { ProvincesList } from '@/components/home/provinces-list'
import { CoverageCta } from '@/components/home/coverage-cta'
import { JsonLd } from '@/components/seo/json-ld'
import { buildBreadcrumbJsonLd, buildPageMetadata, buildWebPageJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site-config'

const homeTitle = 'Frannet: internet de fibra óptica en Ecuador'
const homeDescription =
  'Internet de fibra óptica Frannet en Ecuador: planes de alta velocidad, WiFi 6 y soporte 24/7. Consulta cobertura y precios en tu provincia.'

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
            areaServed: {
              '@type': 'Country',
              name: siteConfig.countryName,
            },
            url: siteConfig.url,
          },
        ]}
      />
      <Hero />
      <DeviceShowcase />
      <ChannelsMarquee />
      <Features />
      <SpeedBand />
      <ProvincesList />
      <CoverageCta />
    </>
  )
}
