import { Hero } from '@/components/home/hero'
import { DeviceShowcase } from '@/components/home/device-showcase'
import { ChannelsMarquee } from '@/components/home/channels-marquee'
import { Features } from '@/components/home/features'
import { SpeedBand } from '@/components/home/speed-band'
import { ProvincesList } from '@/components/home/provinces-list'
import { CoverageCta } from '@/components/home/coverage-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <DeviceShowcase />
      <ChannelsMarquee />
      <Features />
      <SpeedBand />
      <ProvincesList />
      <CoverageCta />
    </>
  )
}
