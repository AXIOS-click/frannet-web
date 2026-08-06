/**
 * ============================================================
 *  CONFIGURACIÓN DEL SITIO — EDITABLE
 * ============================================================
 *  Cambia aquí el número de WhatsApp del dueño y el mensaje
 *  por defecto. Todos los botones "Contrata ahora" y el botón
 *  flotante usan estos valores automáticamente.
 *
 *  Formato del número: código de país + número, SIN "+",
 *  espacios ni guiones. Ejemplo Ecuador: 5939XXXXXXXX
 * ============================================================
 */
export const siteConfig = {
  /** Número de WhatsApp del dueño (formato internacional, sin +). */
  whatsappNumber: '593999999999',
  /** Mensaje que se autocompleta al abrir WhatsApp. */
  whatsappDefaultMessage: 'Hola Frannet 👋, quiero información para contratar internet.',
  /** Texto que muestra el botón flotante al pasar el cursor. */
  whatsappTooltip: '¿Hablamos? Escríbenos',
}

/**
 * Construye un enlace de WhatsApp (wa.me) con un mensaje opcional.
 * Si no se pasa mensaje, usa el mensaje por defecto de la config.
 */
export function whatsappUrl(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.whatsappDefaultMessage)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
}
