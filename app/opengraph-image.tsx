import { ImageResponse } from 'next/og'

import { siteConfig } from '@/lib/site-config'

export const alt = 'Frannet, internet de fibra óptica en Ecuador'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #081923 0%, #102f3f 56%, #ed1c24 140%)',
          color: '#ffffff',
          padding: '70px 78px',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 35,
            fontWeight: 800,
            letterSpacing: 5,
            textTransform: 'uppercase',
            color: '#ff4b51',
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
          <div style={{ display: 'flex', fontSize: 78, fontWeight: 800, lineHeight: 0.98 }}>
            Internet de fibra óptica en Ecuador
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 30, color: '#d8e5eb' }}>
            Velocidad, estabilidad y soporte 24/7.
          </div>
        </div>
      </div>
    ),
    size,
  )
}
