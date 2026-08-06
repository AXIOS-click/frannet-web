import type { Metadata } from 'next'
import { FileText } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { JsonLd } from '@/components/seo/json-ld'
import { buildBreadcrumbJsonLd, buildPageMetadata, buildWebPageJsonLd } from '@/lib/seo'
import { emailUrl, siteConfig } from '@/lib/site-config'

const termsTitle = 'Términos y condiciones del servicio de internet'
const termsDescription =
  'Consulta los términos del servicio de internet Frannet en Ecuador: contratación, fibra óptica, equipos, facturación, soporte, uso aceptable y datos personales.'

export const metadata: Metadata = buildPageMetadata({
  title: termsTitle,
  description: termsDescription,
  path: '/terminos',
  keywords: ['términos servicio internet', 'contrato internet Ecuador', 'condiciones Frannet'],
})

const sections = [
  {
    title: '1. Aceptación del servicio',
    body: 'Al contratar cualquiera de los planes de internet de Frannet, el cliente acepta íntegramente estos Términos y Condiciones, así como las regulaciones vigentes emitidas por la ARCOTEL para el servicio de acceso a internet en el Ecuador.',
  },
  {
    title: '2. Descripción del servicio',
    body: 'Frannet provee servicio de acceso a internet mediante fibra óptica. Las velocidades contratadas corresponden a la velocidad máxima del plan; la velocidad efectiva puede variar según factores técnicos, ubicación y saturación de la red, respetando siempre los parámetros mínimos garantizados por la normativa.',
  },
  {
    title: '3. Instalación y equipos',
    body: 'La instalación incluye la configuración del router entregado en comodato. El equipo es propiedad de Frannet y deberá ser devuelto en buen estado al finalizar el contrato. Daños por mal uso podrán generar cargos adicionales.',
  },
  {
    title: '4. Facturación y pagos',
    body: 'El servicio se factura de forma mensual anticipada. La falta de pago dentro de los plazos establecidos podrá derivar en la suspensión temporal del servicio, y su reactivación estará sujeta a la regularización de los valores pendientes.',
  },
  {
    title: '5. Uso aceptable',
    body: 'El cliente se compromete a utilizar el servicio de forma lícita, absteniéndose de realizar actividades que infrinjan la ley, vulneren derechos de terceros o comprometan la integridad y seguridad de la red de Frannet o de otros usuarios.',
  },
  {
    title: '6. Soporte técnico',
    body: 'Frannet ofrece soporte técnico 24/7 a través de sus canales oficiales. Los tiempos de atención y resolución se gestionan según la criticidad del reporte y la disponibilidad de acceso al domicilio del cliente cuando sea necesario.',
  },
  {
    title: '7. Vigencia y terminación',
    body: 'El contrato tiene la vigencia acordada al momento de la contratación. Cualquiera de las partes podrá darlo por terminado conforme a las condiciones pactadas y a la normativa aplicable, notificando con la anticipación correspondiente.',
  },
  {
    title: '8. Protección de datos',
    body: 'Los datos personales del cliente se tratan conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador. Frannet no comercializa la información de sus clientes y aplica medidas de seguridad para su resguardo.',
  },
]

export default function TerminosPage() {
  return (
    <div className="pt-24 md:pt-32">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Términos y condiciones', path: '/terminos' },
          ]),
          buildWebPageJsonLd(termsTitle, termsDescription, '/terminos'),
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">
            <FileText className="h-4 w-4" />
            Legal
          </span>
          <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-tight text-secondary md:text-5xl">
            Términos y condiciones
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Última actualización: enero {new Date().getFullYear()}. Estos términos rigen la
            prestación del servicio de internet Frannet en el Ecuador.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <div className="space-y-8">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.03}>
              <article className="border-l-2 border-primary/30 pl-5">
                <h2 className="font-sans text-xl font-bold text-secondary">{s.title}</h2>
                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="rounded-2xl border border-border bg-muted p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Para consultas sobre estos términos, escríbenos a{' '}
              <a
                href={emailUrl(siteConfig.contact.legalEmail)}
                className="font-semibold text-secondary hover:text-primary hover:underline"
              >
                {siteConfig.contact.legalEmail}
              </a>
              . Este documento es referencial y podrá actualizarse conforme a la normativa vigente de la{' '}
              <a
                href="https://www.arcotel.gob.ec"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                ARCOTEL
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
