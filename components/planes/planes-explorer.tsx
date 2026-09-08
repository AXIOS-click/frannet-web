'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ScrollScene } from '@/components/scroll-scene'
import { Check, MapPin, Star } from 'lucide-react'
import { EcuadorMap } from './ecuador-map'
import {
  MAP_COLORS,
  getAvailableProvinces,
  getPlansForProvince,
  getProvince,
} from '@/lib/plans'
import { toSlug } from '@/lib/plan-pages'
import { whatsappUrl } from '@/lib/site-config'
import { WhatsAppGlyph } from '@/components/whatsapp-button'

const LEGEND = [
  { label: 'Cobertura en localidades indicadas', color: MAP_COLORS.available },
  { label: 'Sin cobertura', color: MAP_COLORS.unavailable },
]

export function PlanesExplorer() {
  const availableProvinces = getAvailableProvinces()
  const [selected, setSelected] = useState<string | null>(availableProvinces[0]?.key ?? null)
  const province = selected ? getProvince(selected) : null
  const plans = useMemo(() => (selected ? getPlansForProvince(selected) : []), [selected])

  return (
    <ScrollScene className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Map column */}
      <div data-scroll-reveal className="self-start rounded-3xl border border-border bg-card p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          {LEGEND.map((l) => (
            <span
              key={l.label}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span
                className="h-3 w-3 rounded-full border border-border"
                style={{ backgroundColor: l.color }}
              />
              {l.label}
            </span>
          ))}
        </div>

        <EcuadorMap selected={selected} onSelect={setSelected} />
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          El mapa ubica las provincias de referencia. El servicio está disponible únicamente en
          Gualaquiza y San Carlos de las Minas, previa validación de tu dirección.
        </p>

        {/* mobile-friendly select (only available provinces) */}
        <div className="mt-4">
          <label
            htmlFor="province-select"
            className="mb-1.5 block text-sm font-medium text-secondary"
          >
            Elige tu localidad
          </label>
          <select
            id="province-select"
            value={selected ?? ''}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary"
          >
            {[...availableProvinces]
              .sort((a, b) => a.label.localeCompare(b.label))
              .map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label} - {p.locality}
                </option>
              ))}
          </select>
          <p className="mt-2 text-xs text-muted-foreground">
            Cobertura solo en las dos localidades indicadas.{' '}
            <a
              href={whatsappUrl('Hola Frannet, quiero consultar cobertura en mi dirección.')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Escríbenos
            </a>
            .
          </p>
        </div>
      </div>

      {/* Plans column */}
      <div>
          <ScrollScene
            key={selected ?? 'empty'}
          >
            {province ? (
              <>
                <div data-scroll-reveal className="flex items-center gap-2 text-primary">
                  <MapPin className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    {province.region}
                  </span>
                </div>
                <h2 data-scroll-reveal className="mt-2 text-3xl font-bold text-secondary">
                  Planes en {province.label} - {province.locality}
                </h2>
                <p data-scroll-reveal className="mt-1 text-muted-foreground">
                  Mismos planes y precios en ambas localidades. Instalación gratuita.
                </p>

                <div className="mt-6 space-y-4">
                  {plans.map((plan, i) => (
                    <div
                      key={plan.name}
                      data-scroll-reveal="card"
                      data-scroll-delay={i * 0.08}
                      className={`relative overflow-hidden rounded-2xl border p-5 transition-shadow hover:shadow-[0_20px_50px_-30px_rgba(8,25,35,0.4)] ${
                        plan.highlight ? 'border-primary bg-accent' : 'border-border bg-card'
                      }`}
                    >
                      {plan.highlight && (
                        <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                          <Star className="h-3 w-3" />
                          Más popular
                        </span>
                      )}
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-secondary">{plan.name}</h3>
                          <p className="mt-1 text-3xl font-extrabold text-primary">
                            {plan.speed}
                            <span className="text-base font-medium text-muted-foreground">
                              {' '}
                              Mbps
                            </span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-secondary">${plan.price}</p>
                          <p className="text-xs text-muted-foreground">/ mes</p>
                        </div>
                      </div>
                      <ul className="mt-4 grid gap-2">
                        {plan.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-center gap-2 text-sm text-foreground/80"
                          >
                            <Check className="h-4 w-4 shrink-0 text-primary" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={whatsappUrl(
                          `Hola Frannet, quiero contratar el plan ${plan.name} (${plan.speed} Mbps por $${plan.price}/mes) en ${province.label} - ${province.locality}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                          plan.highlight
                            ? 'bg-primary text-primary-foreground hover:bg-[var(--brand-red-dark)]'
                            : 'border border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground'
                        }`}
                      >
                        <WhatsAppGlyph className="h-4 w-4" />
                        Contrata ahora
                      </a>
                      <Link
                        href={`/planes/${toSlug(province.label)}/${toSlug(plan.name)}`}
                        className="mt-3 inline-flex w-full items-center justify-center text-sm font-semibold text-primary hover:underline"
                      >
                        Ver todos los detalles en {province.label} - {province.locality}
                      </Link>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex h-full min-h-[300px] items-center justify-center rounded-3xl border border-dashed border-border p-8 text-center">
                <p className="text-muted-foreground">
                  Selecciona una localidad disponible en el mapa para ver los planes.
                </p>
              </div>
            )}
          </ScrollScene>
      </div>
    </ScrollScene>
  )
}
