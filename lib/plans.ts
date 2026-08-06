export type Region = 'Costa' | 'Sierra' | 'Amazonía' | 'Insular'

export type Plan = {
  name: string
  speed: number // Mbps
  price: number // USD / mes
  highlight?: boolean
  perks: string[]
}

export type ProvinceInfo = {
  /** Must match the "name" property in the GeoJSON */
  key: string
  label: string
  capital: string
  region: Region
}

/** The 24 provinces, keyed exactly as they appear in the GeoJSON. */
export const PROVINCES: ProvinceInfo[] = [
  { key: 'Azuay', label: 'Azuay', capital: 'Cuenca', region: 'Sierra' },
  { key: 'Bolivar', label: 'Bolívar', capital: 'Guaranda', region: 'Sierra' },
  { key: 'Cañar', label: 'Cañar', capital: 'Azogues', region: 'Sierra' },
  { key: 'Carchi', label: 'Carchi', capital: 'Tulcán', region: 'Sierra' },
  { key: 'Chimborazo', label: 'Chimborazo', capital: 'Riobamba', region: 'Sierra' },
  { key: 'Cotopaxi', label: 'Cotopaxi', capital: 'Latacunga', region: 'Sierra' },
  { key: 'El Oro', label: 'El Oro', capital: 'Machala', region: 'Costa' },
  { key: 'Esmeraldas', label: 'Esmeraldas', capital: 'Esmeraldas', region: 'Costa' },
  { key: 'Galapagos', label: 'Galápagos', capital: 'Puerto Baquerizo Moreno', region: 'Insular' },
  { key: 'Guayas', label: 'Guayas', capital: 'Guayaquil', region: 'Costa' },
  { key: 'Imbabura', label: 'Imbabura', capital: 'Ibarra', region: 'Sierra' },
  { key: 'Loja', label: 'Loja', capital: 'Loja', region: 'Sierra' },
  { key: 'Los Rios', label: 'Los Ríos', capital: 'Babahoyo', region: 'Costa' },
  { key: 'Manabi', label: 'Manabí', capital: 'Portoviejo', region: 'Costa' },
  { key: 'Morona Santiago', label: 'Morona Santiago', capital: 'Macas', region: 'Amazonía' },
  { key: 'Napo', label: 'Napo', capital: 'Tena', region: 'Amazonía' },
  { key: 'Orellana', label: 'Orellana', capital: 'Puerto Francisco de Orellana', region: 'Amazonía' },
  { key: 'Pastaza', label: 'Pastaza', capital: 'Puyo', region: 'Amazonía' },
  { key: 'Pichincha', label: 'Pichincha', capital: 'Quito', region: 'Sierra' },
  { key: 'Santa Elena', label: 'Santa Elena', capital: 'Santa Elena', region: 'Costa' },
  {
    key: 'Santo Domingo De Los Tsachilas',
    label: 'Santo Domingo',
    capital: 'Santo Domingo',
    region: 'Costa',
  },
  { key: 'Sucumbios', label: 'Sucumbíos', capital: 'Nueva Loja', region: 'Amazonía' },
  { key: 'Tungurahua', label: 'Tungurahua', capital: 'Ambato', region: 'Sierra' },
  { key: 'Zamora Chinchipe', label: 'Zamora Chinchipe', capital: 'Zamora', region: 'Amazonía' },
]

/**
 * ============================================================
 *  PROVINCIAS CON COBERTURA — EDITABLE
 * ============================================================
 *  Agrega aquí la "key" (igual que en PROVINCES) de cada
 *  provincia donde ya damos servicio. Solo estas se pintan
 *  y se pueden seleccionar en el mapa.
 * ============================================================
 */
export const AVAILABLE_PROVINCES: string[] = ['Morona Santiago', 'Zamora Chinchipe']

/**
 * ============================================================
 *  PLANES POR PROVINCIA — EDITABLE
 * ============================================================
 *  Cada provincia disponible tiene su propia lista de planes.
 *  Puedes cambiar nombre, velocidad (Mbps), precio (USD/mes),
 *  beneficios y marcar uno como "highlight" (Más popular).
 * ============================================================
 */
export const PROVINCE_PLANS: Record<string, Plan[]> = {
  'Morona Santiago': [
    {
      name: 'Frannet Hogar',
      speed: 300,
      price: 22,
      perks: ['WiFi 6 incluido', 'Instalación gratis', 'Soporte 24/7'],
    },
    {
      name: 'Frannet Pro',
      speed: 600,
      price: 30,
      highlight: true,
      perks: ['WiFi 6 mesh', 'IP dinámica', 'Netflix + Prime 3 meses', 'Soporte prioritario'],
    },
    {
      name: 'Frannet Max',
      speed: 1000,
      price: 42,
      perks: ['WiFi 6 mesh x2', 'IP fija opcional', 'Streaming ilimitado', 'Técnico dedicado'],
    },
  ],
  'Zamora Chinchipe': [
    {
      name: 'Frannet Hogar',
      speed: 250,
      price: 23,
      perks: ['WiFi 6 incluido', 'Instalación gratis', 'Soporte 24/7'],
    },
    {
      name: 'Frannet Pro',
      speed: 500,
      price: 31,
      highlight: true,
      perks: ['WiFi 6 mesh', 'IP dinámica', 'Netflix + Prime 3 meses', 'Soporte prioritario'],
    },
    {
      name: 'Frannet Max',
      speed: 900,
      price: 44,
      perks: ['WiFi 6 mesh x2', 'IP fija opcional', 'Streaming ilimitado', 'Técnico dedicado'],
    },
  ],
}

/** Colores del mapa según disponibilidad. */
export const MAP_COLORS = {
  available: '#ed1c24', // rojo corporativo
  unavailable: '#eef1f3', // gris muy claro (próximamente)
  border: '#cfd6da',
} as const

export function isProvinceAvailable(key: string): boolean {
  return AVAILABLE_PROVINCES.includes(key)
}

export function getPlansForProvince(key: string): Plan[] {
  return PROVINCE_PLANS[key] ?? []
}

export function getProvince(key: string): ProvinceInfo | undefined {
  return PROVINCES.find((p) => p.key === key)
}

/** Lista de provincias disponibles con su info completa. */
export function getAvailableProvinces(): ProvinceInfo[] {
  return AVAILABLE_PROVINCES.map((k) => getProvince(k)).filter(
    (p): p is ProvinceInfo => Boolean(p),
  )
}
