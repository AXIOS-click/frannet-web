'use client'

import { useMemo, useState } from 'react'
import { geoIdentity, geoPath } from 'd3-geo'
import { motion } from 'motion/react'
import geoData from '@/lib/ecuador-geo.json'
import { PROVINCES, MAP_COLORS, getProvince, isProvinceAvailable } from '@/lib/plans'

const WIDTH = 640
const HEIGHT = 720

type Feature = {
  type: 'Feature'
  properties: { name?: string }
  geometry: unknown
}

// Build the projected paths once (module-level memo via useMemo in component).
function useGeoPaths() {
  return useMemo(() => {
    const features = (geoData as unknown as { features: Feature[] }).features.filter(
      (f) => f.properties?.name,
    )
    const collection = { type: 'FeatureCollection', features } as unknown as GeoJSON.GeoJSON

    const projection = geoIdentity().reflectY(true).fitExtent(
      [
        [24, 24],
        [WIDTH - 24, HEIGHT - 24],
      ],
      collection,
    )
    const path = geoPath(projection)

    return features.map((f) => {
      const known = PROVINCES.find((p) => p.key === f.properties.name)
      return {
        key: f.properties.name as string,
        label: known?.locality ? `${known.label} - ${known.locality}` : known?.label ?? (f.properties.name as string),
        available: isProvinceAvailable(f.properties.name as string),
        d: path(f as unknown as GeoJSON.GeoJSON) ?? '',
        centroid: path.centroid(f as unknown as GeoJSON.GeoJSON),
      }
    })
  }, [])
}

export function EcuadorMap({
  selected,
  onSelect,
}: {
  selected: string | null
  onSelect: (key: string) => void
}) {
  const paths = useGeoPaths()
  const [hovered, setHovered] = useState<string | null>(null)
  const activeKey = hovered ?? selected
  const active = activeKey ? getProvince(activeKey) : null
  const activeAvailable = activeKey ? isProvinceAvailable(activeKey) : false

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full"
        role="group"
        aria-label="Mapa interactivo de las provincias del Ecuador"
      >
        {paths.map((p, i) => {
          const isSelected = selected === p.key
          const isHovered = hovered === p.key

          // Unavailable provinces: greyed out, not interactive.
          if (!p.available) {
            return (
              <motion.path
                key={p.key}
                d={p.d}
                aria-label={`${p.label} (sin cobertura)`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: i * 0.015 }}
                style={{
                  fill: MAP_COLORS.unavailable,
                  stroke: MAP_COLORS.border,
                  strokeWidth: 1,
                }}
              />
            )
          }

          // Available provinces: brand red, interactive.
          return (
            <motion.path
              key={p.key}
              d={p.d}
              tabIndex={0}
              role="button"
              aria-label={`Ver planes de ${p.label}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(p.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(p.key)
                }
              }}
              onMouseEnter={() => setHovered(p.key)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(p.key)}
              onBlur={() => setHovered(null)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: 1,
                scale: isSelected ? 1.015 : 1,
              }}
              transition={{ duration: 0.4, delay: i * 0.015 }}
              className="cursor-pointer outline-none transition-[fill-opacity] duration-200 focus-visible:stroke-[3]"
              style={{
                transformOrigin: 'center',
                transformBox: 'fill-box',
                fill: MAP_COLORS.available,
                fillOpacity: isSelected ? 1 : isHovered ? 0.8 : 0.55,
                stroke: MAP_COLORS.available,
                strokeWidth: isSelected ? 2.5 : 1.5,
              }}
            />
          )
        })}

        {/* pulsing marker on available provinces */}
        {paths
          .filter((p) => p.available)
          .map((p) => {
            const isSelected = selected === p.key
            return (
              <g key={`marker-${p.key}`} style={{ pointerEvents: 'none' }}>
                {isSelected && (
                  <motion.circle
                    cx={p.centroid[0]}
                    cy={p.centroid[1]}
                    r={6}
                    fill="none"
                    stroke={MAP_COLORS.available}
                    strokeWidth={2}
                    initial={{ scale: 0.6, opacity: 0.8 }}
                    animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                    style={{ transformOrigin: `${p.centroid[0]}px ${p.centroid[1]}px` }}
                  />
                )}
                <circle
                  cx={p.centroid[0]}
                  cy={p.centroid[1]}
                  r={isSelected ? 5 : 4}
                  fill="#ffffff"
                  stroke={MAP_COLORS.available}
                  strokeWidth={3}
                />
              </g>
            )
          })}
      </svg>

      {/* floating label */}
      {active && (
        <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-border bg-background/95 px-4 py-2 shadow-sm backdrop-blur">
          <p className="text-sm font-semibold text-secondary">{active.label}</p>
          <p className="text-xs text-muted-foreground">
            {activeAvailable ? `${active.locality} · Cobertura local` : 'Sin cobertura'}
          </p>
        </div>
      )}
    </div>
  )
}
