/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DE FRANNET — EDITABLE
 * ============================================================
 *  Este es el único archivo que debes editar para actualizar la
 *  marca, el dominio, teléfonos, WhatsApp, correos, dirección y
 *  redes sociales. Las variables NEXT_PUBLIC_* de Netlify tienen
 *  prioridad sobre los valores escritos aquí.
 *
 *  WhatsApp: código de país + número, sin "+", espacios o guiones.
 *  Ejemplo Ecuador: 5939XXXXXXXX
 * ============================================================
 */

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, '')
const configuredWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '')

function withHttps(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

function optionalUrl(value?: string): string | undefined {
  const normalized = value?.trim()
  return normalized ? withHttps(normalized) : undefined
}

const socialLinks = [
  optionalUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL)
    ? { label: 'Facebook', href: optionalUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL)! }
    : undefined,
  optionalUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL)
    ? { label: 'Instagram', href: optionalUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL)! }
    : undefined,
  optionalUrl(process.env.NEXT_PUBLIC_TIKTOK_URL)
    ? { label: 'TikTok', href: optionalUrl(process.env.NEXT_PUBLIC_TIKTOK_URL)! }
    : undefined,
].filter((item): item is { label: string; href: string } => Boolean(item))

export const siteConfig = {
  name: 'Frannet',
  shortName: 'Frannet',
  legalName: 'Frannet',
  tagline: 'Te conectamos al mundo',
  description:
    'Frannet ofrece internet de fibra óptica para hogares y negocios en Gualaquiza (Morona Santiago) y San Carlos de las Minas (Zamora Chinchipe), con planes de 300, 400 y 500 Mbps desde $20 al mes.',
  url: withHttps(configuredSiteUrl || 'https://frannet.ec'),
  locale: 'es_EC',
  language: 'es-EC',
  countryCode: 'EC',
  countryName: 'Ecuador',
  currency: 'USD',
  category: 'Proveedor de internet de fibra óptica',
  logoPath: '/brand/frannet-logo.png',
  iconPath: '/brand/frannet-icon.png',
  contact: {
    /** Número legible que se muestra en la web. */
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || '+593 98 103 2381',
    /** Número para enlaces tel: y datos estructurados. Déjalo vacío si aún no está definido. */
    phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER || '',
    /** Número internacional de WhatsApp, sin +. Sustituye este valor antes de publicar. */
    whatsappNumber: configuredWhatsapp || '593981032381',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hola@frannet.ec',
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'soporte@frannet.ec',
    legalEmail: process.env.NEXT_PUBLIC_LEGAL_EMAIL || 'legal@frannet.ec',
    securityEmail: process.env.NEXT_PUBLIC_SECURITY_EMAIL || 'seguridad@frannet.ec',
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || 'Gualaquiza · San Carlos de las Minas',
    whatsappDefaultMessage:
      process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
      'Hola Frannet 👋, quiero información para contratar internet.',
    whatsappTooltip: '¿Hablamos? Escríbenos',
  },
  socialLinks,
} as const

export const brandKeywords = [
  'Frannet',
  'internet de fibra óptica',
  'planes de internet',
  'internet para hogar',
  'internet en Ecuador',
  'fibra óptica Ecuador',
  'internet en Gualaquiza',
  'proveedor de internet Ecuador',
] as const

/** Construye un enlace de WhatsApp con un mensaje opcional. */
export function whatsappUrl(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.contact.whatsappDefaultMessage)
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`
}

/** Construye un enlace telefónico si se configuró un número marcable. */
export function phoneUrl(): string | undefined {
  const number = siteConfig.contact.phoneNumber.replace(/[^\d+]/g, '')
  return number ? `tel:${number}` : undefined
}

export function emailUrl(email: string): string {
  return `mailto:${email}`
}
