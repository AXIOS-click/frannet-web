import { ImageResponse } from 'next/og'

import { getProvincePlanPage } from '@/lib/plan-pages'
import { siteConfig } from '@/lib/site-config'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

type OpenGraphImageProps = {
  params: Promise<{ provincia: string; plan: string }>
}

export default async function PlanOpenGraphImage({ params }: OpenGraphImageProps) {
  const { provincia, plan } = await params
  const page = getProvincePlanPage(provincia, plan)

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
          <div style={{ display: 'flex', fontSize: 42, color: '#d8e5eb' }}>
            Internet en {page?.province.locality ?? 'Ecuador'}
          </div>
          <div style={{ display: 'flex', marginTop: 16, fontSize: 78, fontWeight: 800, lineHeight: 0.98 }}>
            {page ? `${page.plan.name} · ${page.plan.speed} Mbps` : 'Internet de fibra óptica'}
          </div>
          {page ? (
            <div style={{ display: 'flex', marginTop: 28, fontSize: 34, color: '#ff6267' }}>
              ${page.plan.price} al mes · Consulta cobertura
            </div>
          ) : null}
        </div>
      </div>
    ),
    size,
  )
}
