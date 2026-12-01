import { useState, type FormEvent } from 'react'
import {
  CheckCircle2,
  MapPin,
  Menu,
  Package,
  Search,
  Truck,
  X,
} from 'lucide-react'
import './frontend5.css'

interface SampleParcel {
  code: string
  route: string
  status: string
  eta: string
}

const SAMPLE_PARCELS: SampleParcel[] = [
  {
    code: 'DC-4092',
    route: 'Dhaka Hub → Chattogram Port',
    status: 'In Transit',
    eta: 'Arrives today by 17:30',
  },
  {
    code: 'DC-4091',
    route: 'Banani Dock → Sylhet North',
    status: 'Delivered',
    eta: 'Signed at 11:15',
  },
  {
    code: 'DC-4088',
    route: 'Mirpur Hub → Rajshahi City',
    status: 'Out for Delivery',
    eta: 'Courier 3 stops away',
  },
]

interface HubZone {
  id: string
  name: string
  hubs: string
  cutoff: string
  service: string
  cx: number
  cy: number
}

const HUB_ZONES: HubZone[] = [
  {
    id: 'dhaka',
    name: 'Dhaka Metro',
    hubs: '14 sorting depots',
    cutoff: '15:00 same-day cutoff',
    service: '4-hour metro express and scheduled merchant vans.',
    cx: 175,
    cy: 145,
  },
  {
    id: 'ctg',
    name: 'Chattogram',
    hubs: '8 coastal hubs',
    cutoff: '18:00 overnight linehaul',
    service: 'Direct port-to-warehouse express and next-day doorstep delivery.',
    cx: 245,
    cy: 225,
  },
  {
    id: 'sylhet',
    name: 'Sylhet North',
    hubs: '5 regional depots',
    cutoff: '17:00 overnight dispatch',
    service: 'Daily morning rail and van handoffs across northeast districts.',
    cx: 248,
    cy: 102,
  },
  {
    id: 'rajshahi',
    name: 'Rajshahi',
    hubs: '6 western hubs',
    cutoff: '16:30 linehaul cutoff',
    service: 'Temperature-safe parcels and next-day merchant returns.',
    cx: 95,
    cy: 122,
  },
]

type FeatureTabId = 'waybills' | 'queue' | 'routes' | 'proof'

const FEATURE_TABS: {
  id: FeatureTabId
  label: string
  title: string
  description: string
  bullets: string[]
}[] = [
  {
    id: 'waybills',
    label: 'Waybills',
    title: 'Print thermal labels in one click',
    description:
      'Generate 4×6 thermal stickers or A4 manifests with zone routing codes, COD amounts, and scannable barcodes.',
    bullets: ['Batch PDF & thermal export', 'Auto-assigned district codes', 'Custom merchant branding'],
  },
  {
    id: 'queue',
    label: 'Pickup Queue',
    title: 'Assign riders to merchant windows',
    description:
      'Group nearby store pickups into balanced morning and afternoon van runs before drivers leave the depot.',
    bullets: ['Morning & afternoon windows', 'Automatic stop sequencing', 'Live driver capacity check'],
  },
  {
    id: 'routes',
    label: 'Route Tracking',
    title: 'Follow every hub handoff',
    description:
      'See each parcel move from merchant dock to sorting hub to local courier without switching carrier portals.',
    bullets: ['64-district hub visibility', 'Shareable customer tracking links', 'Delay alerts at scan'],
  },
  {
    id: 'proof',
    label: 'Delivery Proof',
    title: 'Capture signatures at the door',
    description:
      'Drivers record recipient signatures, doorstep photos, and COD settlement notes directly on the waybill record.',
    bullets: ['Photo & signature attachment', 'Timestamped GPS handoff', 'Instant merchant settlement'],
  },
]

export default function Frontend5Page() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [activeParcel, setActiveParcel] = useState<SampleParcel | null>(null)
  const [activeZoneId, setActiveZoneId] = useState<string>('dhaka')
  const [activeTabId, setActiveTabId] = useState<FeatureTabId>('waybills')

  const activeZone = HUB_ZONES.find((z) => z.id === activeZoneId) ?? HUB_ZONES[0]
  const activeTab = FEATURE_TABS.find((t) => t.id === activeTabId) ?? FEATURE_TABS[0]

  const filteredSuggestions = SAMPLE_PARCELS.filter((item) => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    return item.code.toLowerCase().includes(q) || item.route.toLowerCase().includes(q)
  })

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const q = searchQuery.trim().toLowerCase()
    const match =
      SAMPLE_PARCELS.find(
        (p) => p.code.toLowerCase() === q || p.route.toLowerCase().includes(q)
      ) ?? SAMPLE_PARCELS[0]
    setActiveParcel(match)
    setSearchFocused(false)
  }

  return (
    <div className="unseen-courier">
      {/* Sticky Glassmorphic Navbar */}
      <div className="unseen-navw">
        <div className="unseen-container">
          <nav aria-label="Primary navigation">
            <a
              href="/frontend/5"
              className="unseen-focus flex items-center gap-2.5 rounded-lg text-lg font-semibold tracking-tight text-white lg:text-white max-[1000px]:text-[#16211c]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f6b4f] text-white">
                <Package className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>DakCourier</span>
            </a>

            <div className="hidden items-center gap-8 text-[15px] font-medium text-white/90 lg:flex">
              <a href="#prepare" className="unseen-focus rounded px-1 py-0.5 hover:text-white">
                Workflow
              </a>
              <a href="#mapbd-sec" className="unseen-focus rounded px-1 py-0.5 hover:text-white">
                64-District Map
              </a>
              <a href="#features" className="unseen-focus rounded px-1 py-0.5 hover:text-white">
                Platform
              </a>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href="#features"
                className="unseen-btn out unseen-focus !py-2.5 !px-4 !text-sm"
              >
                Sign in
              </a>
              <a
                href="#hero"
                className="unseen-btn unseen-focus !py-2.5 !px-4 !text-sm"
              >
                Book a pickup
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="unseen-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e4e8e6] text-[#16211c] lg:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {mobileNavOpen && (
            <div className="border-t border-[#e4e8e6] bg-white py-4 lg:hidden">
              <div className="flex flex-col gap-3 text-sm font-medium text-[#16211c]">
                <a href="#prepare" onClick={() => setMobileNavOpen(false)}>
                  Workflow
                </a>
                <a href="#mapbd-sec" onClick={() => setMobileNavOpen(false)}>
                  64-District Map
                </a>
                <a href="#features" onClick={() => setMobileNavOpen(false)}>
                  Platform
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <main>
        {/* Full-Viewport Hero */}
        <header className="unseen-hero" id="hero">
          {/* Atmospheric Route Backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 76% 38%, rgba(15, 107, 79, 0.55) 0%, rgba(13, 52, 61, 0.92) 55%, #091d22 100%)',
              }}
            />
            <svg
              viewBox="0 0 1200 700"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full opacity-35"
              aria-hidden="true"
            >
              <path
                d="M -40 540 Q 260 360, 560 440 T 1240 210"
                fill="none"
                stroke="#4fd19a"
                strokeWidth="2.5"
                strokeDasharray="8 10"
              />
              <path
                d="M 120 690 Q 480 420, 780 340 T 1180 90"
                fill="none"
                stroke="#a8e3c7"
                strokeWidth="1.5"
              />
              <circle cx="560" cy="440" r="8" fill="#4fd19a" />
              <circle cx="885" cy="308" r="10" fill="#ffffff" opacity="0.8" />
              <circle cx="1060" cy="240" r="6" fill="#a8e3c7" />
            </svg>
          </div>

          <div className="shade" />

          <div className="unseen-container relative z-10 flex h-full flex-col justify-center">
            <div className="max-w-[640px] pb-6">
              <span className="unseen-eyebrow" style={{ color: '#a8e3c7' }}>
                Online Courier Management System
              </span>

              <h1>
                Every parcel across all 64 districts, managed from one desk.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Schedule merchant pickups, print thermal waybills, and track regional van handoffs
                with clear delivery proof at every doorstep.
              </p>

              {/* Frosted-Glass Hero Search (.find + .fsug) */}
              <form onSubmit={handleSearchSubmit} className="relative mt-8 max-w-xl">
                <div className="unseen-find">
                  <Search className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Track waybill ID (e.g. DC-4092) or hub"
                    aria-label="Track waybill ID or hub"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/75 focus:outline-none sm:text-base"
                  />
                  <button type="submit" className="unseen-btn unseen-focus shrink-0">
                    Track
                  </button>
                </div>

                {searchFocused && (
                  <ul className="unseen-fsug space-y-1">
                    {filteredSuggestions.map((item) => (
                      <li key={item.code}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            setSearchQuery(item.code)
                            setActiveParcel(item)
                            setSearchFocused(false)
                          }}
                          className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-white hover:bg-[#0f6b4f]/50"
                        >
                          <span className="font-semibold">{item.code}</span>
                          <span className="text-xs text-white/80">{item.route}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </form>

              {activeParcel && (
                <div className="mt-4 inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/20 bg-[#0c1813]/60 px-4 py-2.5 text-sm text-white backdrop-blur-md">
                  <span className="font-semibold text-[#a8e3c7]">{activeParcel.code}</span>
                  <span>{activeParcel.route}</span>
                  <span className="rounded-full bg-[#0f6b4f] px-2.5 py-0.5 text-xs font-semibold">
                    {activeParcel.status}
                  </span>
                  <span className="text-xs text-white/80">{activeParcel.eta}</span>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dark Trust Bar (.trust) */}
        <section className="bg-[#0d1512] py-10 text-white">
          <div className="unseen-container grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">64</p>
              <p className="mt-1 text-sm text-white/75">Districts connected</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">4×6</p>
              <p className="mt-1 text-sm text-white/75">Thermal &amp; A4 waybills</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">Same-Day</p>
              <p className="mt-1 text-sm text-white/75">Metro express windows</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">100%</p>
              <p className="mt-1 text-sm text-white/75">Signature &amp; photo proof</p>
            </div>
          </div>
        </section>

        {/* Before / On the Road / After (.sec.cuf) */}
        <section className="unseen-sec" id="prepare">
          <div className="unseen-container">
            <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <span className="unseen-eyebrow">End-to-End Dispatch</span>
                <h2 className="unseen-h2">Before pickup, on the road, and at the doorstep.</h2>
              </div>
              <p className="unseen-lead md:col-span-5 md:col-start-8">
                A calm, structured workflow that keeps merchants, hub sorters, and couriers aligned
                on every parcel.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-[#e4e8e6] bg-white p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6efea] text-[#0f6b4f]">
                  <Package className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#16211c]">1. Book &amp; label</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5d6762]">
                  Create single or batch orders, print scannable waybills, and reserve a rider
                  collection window.
                </p>
              </div>

              <div className="rounded-xl border border-[#e4e8e6] bg-white p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6efea] text-[#0f6b4f]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#16211c]">2. Sort &amp; dispatch</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5d6762]">
                  Parcels are scanned at regional depots and routed to local delivery vans by
                  postal zone.
                </p>
              </div>

              <div className="rounded-xl border border-[#e4e8e6] bg-white p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6efea] text-[#0f6b4f]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#16211c]">3. Confirm handoff</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5d6762]">
                  Record recipient signature and photo proof so merchants and buyers see exact
                  delivery status.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive District Map Band (#mapbd-sec on Soft Sage) */}
        <section className="unseen-sec bg-[#e6efea]" id="mapbd-sec">
          <div className="unseen-container">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="unseen-eyebrow">Regional Network</span>
                <h2 className="unseen-h2">Inspect hub cutoffs across major zones.</h2>
                <p className="unseen-lead mt-4">
                  Select a regional hub to preview sorting depot coverage and dispatch cutoffs.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-2.5">
                  {HUB_ZONES.map((zone) => {
                    const selected = zone.id === activeZoneId
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setActiveZoneId(zone.id)}
                        className={`unseen-focus cursor-pointer rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                          selected
                            ? 'border-[#0b4d36] bg-[#0b4d36] text-white'
                            : 'border-[#cfd7d3] bg-white text-[#16211c] hover:bg-[#f5f7f6]'
                        }`}
                      >
                        {zone.name}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-6 rounded-xl border border-[#cfd7d3] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-[#16211c]">{activeZone.name}</h3>
                    <span className="rounded-full bg-[#e6efea] px-3 py-1 text-xs font-semibold text-[#0f6b4f]">
                      {activeZone.hubs}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#5d6762]">{activeZone.service}</p>
                  <p className="mt-3 text-xs font-semibold text-[#3f6b58]">{activeZone.cutoff}</p>
                </div>
              </div>

              {/* Dotted Hub Map Visual */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#cfd7d3] bg-white p-6 sm:p-8">
                  <div className="mb-4 flex items-center justify-between text-xs font-semibold text-[#5d6762]">
                    <span className="flex items-center gap-1.5 text-[#0f6b4f]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      Active Hub: {activeZone.name}
                    </span>
                    <span>{activeZone.cutoff}</span>
                  </div>

                  <svg
                    viewBox="0 0 340 280"
                    className="mx-auto w-full max-w-md"
                    role="img"
                    aria-label={`Hub coverage map showing ${activeZone.name}`}
                  >
                    {/* Dotted Grid Background */}
                    <defs>
                      <pattern
                        id="bdDots"
                        width="14"
                        height="14"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle cx="3" cy="3" r="1.5" fill="#d3e0d9" />
                      </pattern>
                    </defs>
                    <rect width="340" height="280" rx="16" fill="url(#bdDots)" />

                    {/* Simplified Country Silhouette */}
                    <path
                      d="M118 34 L176 42 L202 74 L268 88 L266 126 L236 154 L268 240 L238 252 L212 206 L168 222 L114 212 L88 164 L68 112 L94 64 Z"
                      fill="#e6efea"
                      stroke="#0f6b4f"
                      strokeWidth="2"
                    />

                    {/* Linehaul Connections from Dhaka */}
                    {HUB_ZONES.filter((z) => z.id !== 'dhaka').map((z) => (
                      <line
                        key={z.id}
                        x1={175}
                        y1={145}
                        x2={z.cx}
                        y2={z.cy}
                        stroke={z.id === activeZoneId ? '#0f6b4f' : '#9ad8bb'}
                        strokeWidth={z.id === activeZoneId ? 2.5 : 1.5}
                        strokeDasharray="4 4"
                      />
                    ))}

                    {/* Hub Nodes */}
                    {HUB_ZONES.map((z) => {
                      const isSelected = z.id === activeZoneId
                      return (
                        <g
                          key={z.id}
                          onClick={() => setActiveZoneId(z.id)}
                          className="cursor-pointer"
                        >
                          {isSelected && (
                            <circle
                              cx={z.cx}
                              cy={z.cy}
                              r="16"
                              fill="#0f6b4f"
                              opacity="0.18"
                            />
                          )}
                          <circle
                            cx={z.cx}
                            cy={z.cy}
                            r={isSelected ? 8 : 5.5}
                            fill={isSelected ? '#0b4d36' : '#0f6b4f'}
                            stroke="#ffffff"
                            strokeWidth="2"
                          />
                        </g>
                      )
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Tabs (.cuf2) */}
        <section className="unseen-sec" id="features">
          <div className="unseen-container">
            <div className="mb-10 flex flex-wrap gap-2 border-b border-[#e4e8e6] pb-4">
              {FEATURE_TABS.map((tab) => {
                const isActive = tab.id === activeTabId
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`unseen-focus cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#0b4d36] text-white'
                        : 'bg-[#f5f7f6] text-[#5d6762] hover:bg-[#eef1ef] hover:text-[#16211c]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="unseen-eyebrow">{activeTab.label}</span>
                <h2 className="unseen-h2">{activeTab.title}</h2>
                <p className="unseen-lead mt-4">{activeTab.description}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#16211c]">
                  {activeTab.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0f6b4f]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean Product Drawing Card (white card, hairline border, grey bars, soft green accent) */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#e4e8e6] bg-[#f5f7f6] p-6 sm:p-10">
                  <div className="rounded-xl border border-[#e4e8e6] bg-white p-6">
                    <div className="flex items-center justify-between border-b border-[#e4e8e6] pb-4">
                      <div className="flex items-center gap-3">
                        <span className="h-3 w-3 rounded-full bg-[#0f6b4f]" />
                        <span className="text-sm font-semibold text-[#16211c]">
                          {activeTab.label} Workspace
                        </span>
                      </div>
                      <span className="rounded-full bg-[#e6efea] px-3 py-1 text-xs font-semibold text-[#0f6b4f]">
                        Active
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      <div className="flex items-center justify-between rounded-lg border border-[#e4e8e6] p-3.5">
                        <div className="space-y-1.5">
                          <div className="h-3 w-36 rounded bg-[#16211c]/80" />
                          <div className="h-2.5 w-24 rounded bg-[#e4e8e6]" />
                        </div>
                        <span className="rounded-md bg-[#e6efea] px-2.5 py-1 text-xs font-semibold text-[#0f6b4f]">
                          Ready
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#e4e8e6] p-3.5">
                        <div className="space-y-1.5">
                          <div className="h-3 w-44 rounded bg-[#16211c]/65" />
                          <div className="h-2.5 w-28 rounded bg-[#e4e8e6]" />
                        </div>
                        <span className="rounded-md bg-[#f5f7f6] px-2.5 py-1 text-xs font-semibold text-[#5d6762]">
                          Queued
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#e4e8e6] p-3.5">
                        <div className="space-y-1.5">
                          <div className="h-3 w-32 rounded bg-[#16211c]/50" />
                          <div className="h-2.5 w-20 rounded bg-[#e4e8e6]" />
                        </div>
                        <span className="rounded-md bg-[#e6efea] px-2.5 py-1 text-xs font-semibold text-[#0f6b4f]">
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Showcase Band (.cu-dk) */}
        <section className="bg-[#0a0f0d] py-20 text-white">
          <div className="unseen-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="unseen-eyebrow" style={{ color: '#4fd19a' }}>
                Built for Courier Operations
              </span>
              <h2 className="unseen-h2 text-white">
                Start dispatching parcels with clear pricing and zero portal clutter.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#hero" className="unseen-btn white unseen-focus">
                Book a pickup
              </a>
              <a href="#mapbd-sec" className="unseen-btn out unseen-focus">
                Check hub coverage
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (.ft) */}
      <footer className="border-t border-[#e4e8e6] bg-white py-12">
        <div className="unseen-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-lg font-semibold text-[#16211c]">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0f6b4f] text-white">
                <Package className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>DakCourier</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-[#5d6762]">
              Courier management for 64 districts: pickup scheduling, thermal waybills, and doorstep
              delivery proof.
            </p>
          </div>
          <div className="flex gap-6 text-sm font-medium text-[#5d6762]">
            <a href="#prepare" className="hover:text-[#0f6b4f]">
              Workflow
            </a>
            <a href="#mapbd-sec" className="hover:text-[#0f6b4f]">
              Coverage
            </a>
            <a href="#features" className="hover:text-[#0f6b4f]">
              Platform
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
