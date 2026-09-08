import { ImageResponse } from 'next/og'

import { getProvincePageBySlug } from '@/lib/plan-pages'
import { siteConfig } from '@/lib/site-config'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

type OpenGraphImageProps = {
  params: Promise<{ provincia: string }>
}

export default async function ProvinceOpenGraphImage({ params }: OpenGraphImageProps) {
  const { provincia } = await params
  const page = getProvincePageBySlug(provincia)
  const speeds = page?.plans.map(({ plan }) => plan.speed).join(' · ')

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #081923 0%, #12394b 70%, #ed1c24 150%)',
          color: '#fff',
          padding: '68px 76px',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#ff4b51', fontSize: 32, fontWeight: 800, letterSpacing: 5 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>
            Planes de internet en {page?.province.locality ?? 'Ecuador'}
          </div>
          <div style={{ display: 'flex', marginTop: 20, fontSize: 32, color: '#d8e5eb' }}>
            {page?.province.label ?? 'Frannet'}
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 34, color: '#d8e5eb' }}>
            {speeds ? `${speeds} Mbps · Fibra óptica Frannet` : 'Fibra óptica Frannet'}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
