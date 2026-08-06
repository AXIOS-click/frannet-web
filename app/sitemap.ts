import type { MetadataRoute } from 'next'

import { getProvincePages, getProvincePlanPages } from '@/lib/plan-pages'
import { toAbsoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const staticRoutes = [
    { path: '/', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/planes', changeFrequency: 'weekly' as const, priority: 0.95 },
    { path: '/seguridad', changeFrequency: 'monthly' as const, priority: 0.6 },
    { path: '/terminos', changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: toAbsoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.path === '/' ? [toAbsoluteUrl('/brand/frannet-logo.png')] : undefined,
  }))

  const provinceEntries: MetadataRoute.Sitemap = getProvincePages().map((page) => ({
    url: toAbsoluteUrl(page.path),
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }))

  const planEntries: MetadataRoute.Sitemap = getProvincePlanPages().map((page) => ({
    url: toAbsoluteUrl(page.path),
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [...staticEntries, ...provinceEntries, ...planEntries]
}
