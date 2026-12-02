import HeroSection, { type AvatarList } from '@/components/ui/hero-01-utils/hero'
import Header, { type NavigationSection } from '@/components/ui/hero-01-utils/header'
import BrandSlider, { type BrandList } from '@/components/ui/hero-01-utils/brand-slider'
import FluidCursor from '@/components/ui/hero-01-utils/fluid-cursor'

const FLUID_COLORS = ['#2563eb', '#0ea5e9', '#14b8a6', '#fbbf24']

export default function DropifyHeroSection() {
  const avatarList: AvatarList[] = [
    {
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      alt: 'Dropify merchant 1',
    },
    {
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      alt: 'Dropify merchant 2',
    },
    {
      image:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
      alt: 'Dropify merchant 3',
    },
    {
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      alt: 'Dropify merchant 4',
    },
  ]

  const navigationData: NavigationSection[] = [
    { title: 'Home', href: '/frontend/7', isActive: true },
    { title: 'Track', href: '#track' },
    { title: 'Services', href: '#services' },
    { title: 'Hubs', href: '#hubs' },
    { title: 'Pricing', href: '#pricing' },
    { title: 'Support', href: '#support' },
  ]

  const brandList: BrandList[] = [
    { name: 'MetroMart' },
    { name: 'SwiftPack' },
    { name: 'GreenLeaf Rx' },
    { name: 'UrbanGoods' },
    { name: 'PortLine' },
  ]

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="relative overflow-clip">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <FluidCursor colors={FLUID_COLORS} className="absolute inset-0" />
        </div>
        <Header navigationData={navigationData} />
        <main className="relative">
          <HeroSection avatarList={avatarList} />
          <BrandSlider brandList={brandList} />
        </main>
      </div>
    </div>
  )
}
