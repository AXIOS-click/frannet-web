import type { Metadata } from 'next'

import type { ProvincePage, ProvincePlanPage } from '@/lib/plan-pages'
import { getAvailableProvinces } from '@/lib/plans'
import { brandKeywords, siteConfig } from '@/lib/site-config'

type SeoImage = {
  url: string
  width?: number
  height?: number
  alt?: string
}

type PageMetadataOptions = {
  title: string
  description: string
  path: string
  keywords?: string[]
  images?: SeoImage[]
  noIndex?: boolean
}

type BreadcrumbItem = {
  name: string
  path: string
}

export function normalizePath(path: string): string {
  if (!path) return '/'
  return path.startsWith('/') ? path : `/${path}`
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  return `${siteConfig.url}${normalizePath(pathOrUrl)}`
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  images = [
    {
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'Frannet, internet de fibra óptica en Ecuador',
    },
  ],
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonical = normalizePath(path)
  const url = toAbsoluteUrl(canonical)
  const openGraphImages = images.map((image) => ({
    url: toAbsoluteUrl(image.url),
    width: image.width ?? 1200,
    height: image.height ?? 630,
    alt: image.alt ?? title,
  }))

  return {
    title,
    description,
    keywords: [...new Set([...brandKeywords, ...keywords])],
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: openGraphImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: openGraphImages.map((image) => image.url),
    },
    robots: noIndex
      ? { index: false, follow: false, noarchive: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-video-preview': -1,
            'max-snippet': -1,
          },
        },
  }
}

export function getCoverageAreasJsonLd() {
  return getAvailableProvinces().map((province) => ({
    '@type': 'Place',
    name: province.locality,
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: province.label,
    },
  }))
}

export function buildOrganizationJsonLd() {
  const contactPoint = {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    availableLanguage: ['es'],
    areaServed: getCoverageAreasJsonLd(),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneNumber || undefined,
    url: `https://wa.me/${siteConfig.contact.whatsappNumber}`,
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl(siteConfig.logoPath),
    },
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneNumber || undefined,
    address: {
      '@type': 'PostalAddress',
      addressCountry: siteConfig.countryCode,
    },
    areaServed: getCoverageAreasJsonLd(),
    sameAs: siteConfig.socialLinks.map((item) => item.href),
    contactPoint,
  }
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}#website`,
    name: siteConfig.name,
    alternateName: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { '@id': `${siteConfig.url}#organization` },
  }
}

export function buildWebPageJsonLd(name: string, description: string, path: string) {
  const url = toAbsoluteUrl(path)

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: siteConfig.language,
    isPartOf: { '@id': `${siteConfig.url}#website` },
    about: { '@id': `${siteConfig.url}#organization` },
  }
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  }
}

export function buildProvinceOfferCatalogJsonLd(page: ProvincePage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Planes de internet Frannet en ${page.province.label} - ${page.province.locality}`,
    url: toAbsoluteUrl(page.path),
    itemListElement: page.plans.map(({ plan, path }) => ({
      '@type': 'Offer',
      name: `${plan.name} ${plan.speed} Mbps`,
      url: toAbsoluteUrl(path),
      price: plan.price.toFixed(2),
      priceCurrency: siteConfig.currency,
      availability: 'https://schema.org/LimitedAvailability',
      eligibleRegion: {
        '@type': 'AdministrativeArea',
        name: page.province.locality,
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: page.province.label,
        },
      },
    })),
  }
}

export function buildPlanServiceJsonLd(page: ProvincePlanPage) {
  const { plan, province, path } = page

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${toAbsoluteUrl(path)}#service`,
    name: `${plan.name} ${plan.speed} Mbps en ${province.label} - ${province.locality}`,
    description: `Plan de internet de fibra óptica de ${plan.speed} Mbps para hogares y negocios en ${province.label} - ${province.locality}.`,
    serviceType: 'Servicio de internet de fibra óptica',
    category: siteConfig.category,
    url: toAbsoluteUrl(path),
    provider: { '@id': `${siteConfig.url}#organization` },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: province.locality,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: province.label,
      },
    },
    termsOfService: toAbsoluteUrl('/terminos'),
    offers: {
      '@type': 'Offer',
      url: toAbsoluteUrl(path),
      price: plan.price.toFixed(2),
      priceCurrency: siteConfig.currency,
      availability: 'https://schema.org/LimitedAvailability',
      description: `${plan.speed} Mbps por $${plan.price} al mes. Instalación sujeta a validación de cobertura.`,
      seller: { '@id': `${siteConfig.url}#organization` },
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Velocidad del plan',
        value: `${plan.speed} Mbps`,
      },
      ...plan.perks.map((perk) => ({
        '@type': 'PropertyValue',
        name: 'Beneficio incluido',
        value: perk,
      })),
    ],
  }
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
