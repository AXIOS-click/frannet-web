import type { Plan, ProvinceInfo } from '@/lib/plans'
import { getAvailableProvinces, getPlansForProvince } from '@/lib/plans'

type ProvinceSeoContent = {
  nearbyAreas: string[]
  localIntro: string
  connectionUse: string
  coverageNote: string
}

const PROVINCE_SEO_CONTENT: Record<string, ProvinceSeoContent> = {
  'Morona Santiago': {
    nearbyAreas: ['Gualaquiza'],
    localIntro:
      'Una conexión estable ayuda a estudiar, trabajar, vender y comunicarse desde la Amazonía ecuatoriana. Frannet ofrece alternativas de fibra óptica pensadas para el ritmo digital de los hogares y negocios de Gualaquiza, Morona Santiago.',
    connectionUse:
      'Ideal para videollamadas, clases virtuales, streaming, juegos en línea y varios dispositivos conectados al mismo tiempo.',
    coverageNote:
      'La instalación depende de una validación técnica de cobertura en Gualaquiza, Morona Santiago. La cobertura se limita a esta localidad.',
  },
  'Zamora Chinchipe': {
    nearbyAreas: ['San Carlos de las Minas'],
    localIntro:
      'Frannet acerca internet de fibra óptica a hogares y negocios de San Carlos de las Minas, Zamora Chinchipe, que necesitan una red rápida para estudiar, emprender, entretenerse y mantenerse conectados.',
    connectionUse:
      'Una opción para teletrabajo, contenido en alta definición, reuniones virtuales, gaming y hogares con múltiples equipos WiFi.',
    coverageNote:
      'La contratación está sujeta a una validación técnica de cobertura en San Carlos de las Minas, Zamora Chinchipe. La cobertura se limita a esta localidad.',
  },
}

const FALLBACK_SEO_CONTENT: ProvinceSeoContent = {
  nearbyAreas: [],
  localIntro:
    'Frannet ofrece alternativas de internet de fibra óptica para hogares y negocios que necesitan velocidad, estabilidad y soporte cercano.',
  connectionUse:
    'Pensado para estudiar, trabajar, disfrutar streaming y conectar varios dispositivos al mismo tiempo.',
  coverageNote: 'La contratación está sujeta a una validación técnica de cobertura en el sector.',
}

export type ProvincePlanPage = {
  province: ProvinceInfo
  plan: Plan
  provinceSlug: string
  planSlug: string
  path: string
  seo: ProvinceSeoContent
}

export type ProvincePage = {
  province: ProvinceInfo
  provinceSlug: string
  path: string
  plans: ProvincePlanPage[]
  seo: ProvinceSeoContent
}

export function toSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function getProvinceSeoContent(provinceKey: string): ProvinceSeoContent {
  return PROVINCE_SEO_CONTENT[provinceKey] ?? FALLBACK_SEO_CONTENT
}

export function getProvincePages(): ProvincePage[] {
  return getAvailableProvinces().map((province) => {
    const provinceSlug = toSlug(province.label)
    const seo = getProvinceSeoContent(province.key)
    const plans = getPlansForProvince(province.key).map((plan) => {
      const planSlug = toSlug(plan.name)

      return {
        province,
        plan,
        provinceSlug,
        planSlug,
        path: `/planes/${provinceSlug}/${planSlug}`,
        seo,
      }
    })

    return {
      province,
      provinceSlug,
      path: `/planes/${provinceSlug}`,
      plans,
      seo,
    }
  })
}

export function getProvincePlanPages(): ProvincePlanPage[] {
  return getProvincePages().flatMap((provincePage) => provincePage.plans)
}

export function getProvincePageBySlug(slug: string): ProvincePage | undefined {
  return getProvincePages().find((item) => item.provinceSlug === slug)
}

export function getProvincePlanPage(
  provinceSlug: string,
  planSlug: string,
): ProvincePlanPage | undefined {
  return getProvincePlanPages().find(
    (item) => item.provinceSlug === provinceSlug && item.planSlug === planSlug,
  )
}

export function buildProvinceKeywords(page: ProvincePage): string[] {
  const { province, seo } = page

  return [
    `internet en ${province.label} - ${province.locality}`,
    `fibra óptica ${province.label} - ${province.locality}`,
    `planes de internet ${province.label} - ${province.locality}`,
    `internet hogar ${province.label} - ${province.locality}`,
    `proveedor de internet ${province.label} - ${province.locality}`,
    `internet en ${province.locality}`,
    ...seo.nearbyAreas.map((area) => `internet en ${area}`),
  ]
}

export function buildPlanKeywords(page: ProvincePlanPage): string[] {
  const { province, plan, seo } = page

  return [
    `${plan.name} ${province.label} - ${province.locality}`,
    `plan de internet ${plan.speed} Mbps ${province.label} - ${province.locality}`,
    `internet fibra óptica ${province.label} - ${province.locality}`,
    `internet hogar ${province.label} - ${province.locality}`,
    `internet en ${province.locality}`,
    `conexión estable ${province.locality}`,
    ...seo.nearbyAreas.map((area) => `fibra óptica en ${area}`),
  ]
}

export function buildProvinceMetaDescription(page: ProvincePage): string {
  const speeds = page.plans.map(({ plan }) => plan.speed)
  const minimumSpeed = Math.min(...speeds)
  const maximumSpeed = Math.max(...speeds)

  return `Compara planes de internet Frannet en ${page.province.label} - ${page.province.locality}, desde ${minimumSpeed} hasta ${maximumSpeed} Mbps. Instalación gratuita, conexión estable y soporte técnico confiable. Consulta cobertura.`
}

export function buildPlanMetaDescription(page: ProvincePlanPage): string {
  const { plan, province } = page
  const featuredPerks = plan.perks.slice(0, 2).join(' e ').toLowerCase()

  return `Plan ${plan.name} de ${plan.speed} Mbps en ${province.label} - ${province.locality} por $${plan.price}/mes, con ${featuredPerks}. Consulta cobertura Frannet en ${province.locality}.`
}
