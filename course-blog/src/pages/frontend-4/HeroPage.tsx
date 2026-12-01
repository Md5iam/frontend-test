import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Search,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react'
import './courierms.css'
import { Badge } from './components/Badge'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { Navbar } from './components/Navbar'
import { MOCK_SHIPMENTS, type Shipment } from './mockData'

interface HeroPageProps {
  onNavigate: (path: string) => void
  dashboardPath: string
  homePath: string
}

export function HeroPage({ onNavigate, dashboardPath, homePath }: HeroPageProps) {
  const [trackingQuery, setTrackingQuery] = useState('')
  const [trackedShipment, setTrackedShipment] = useState<Shipment>(MOCK_SHIPMENTS[0])
  const [lookupError, setLookupError] = useState<string | null>(null)

  function handleTrackSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized = trackingQuery.trim().toUpperCase()
    if (!normalized) {
      setLookupError('Enter a tracking ID such as CMS-4092 to inspect its route.')
      return
    }
    const found = MOCK_SHIPMENTS.find((item) => item.id.toUpperCase() === normalized)
    if (found) {
      setTrackedShipment(found)
      setLookupError(null)
    } else {
      setLookupError(
        `No sample parcel found for "${normalized}". Try CMS-4092, CMS-4091, or CMS-4088.`
      )
    }
  }

  return (
    <div className="courierms-root">
      <Navbar
        onNavigate={onNavigate}
        dashboardPath={dashboardPath}
        homePath={homePath}
      />

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-1.5 text-xs font-bold text-[var(--color-foreground)] shadow-[var(--shadow-sm)]">
                <Truck className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Courier Dispatch &amp; Parcel Tracking</span>
              </div>

              <h1 className="mt-5 text-4xl leading-[1.12] font-bold tracking-tight text-[var(--color-foreground)] sm:text-5xl">
                Dispatch faster. Track every parcel to the doorstep.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-muted-foreground)] sm:text-lg">
                CourierMS brings pickup scheduling, thermal waybill printing, and real-time route
                visibility together for local fleets and growing online stores.
              </p>

              {/* Track Your Parcel Input */}
              <form
                onSubmit={handleTrackSubmit}
                className="mt-8 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-card)] p-3 shadow-[var(--shadow-md)]"
              >
                <label
                  htmlFor="hero-track-input"
                  className="block px-1 text-xs font-bold text-[var(--color-foreground)]"
                >
                  Track your parcel
                </label>
                <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-track-input"
                      type="text"
                      value={trackingQuery}
                      onChange={(e) => setTrackingQuery(e.target.value)}
                      placeholder="Enter tracking ID (e.g. CMS-4092)"
                      className="courierms-transition courierms-focus w-full rounded-lg border border-[#CBD5E1] bg-[var(--color-card)] py-3 pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-[var(--color-muted-foreground)] focus:border-[var(--color-primary)]"
                    />
                  </div>
                  <Button type="submit" variant="blue" size="md">
                    Track Parcel
                  </Button>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--color-muted-foreground)]">
                  <span>
                    {lookupError ?? 'Sample IDs: CMS-4092, CMS-4091, CMS-4090, CMS-4088'}
                  </span>
                </div>
              </form>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate(dashboardPath)}
                >
                  <span>Open Dispatch Dashboard</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById('services')
                    el?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Explore Services
                </Button>
              </div>
            </div>

            {/* Right Column: Live-Style Route & Map Preview Card */}
            <div className="lg:col-span-6">
              <Card className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-muted-foreground)]">
                      Sample Route Preview
                    </p>
                    <h2 className="courierms-tabular mt-0.5 text-xl font-bold text-[var(--color-foreground)]">
                      {trackedShipment.id} — {trackedShipment.recipient}
                    </h2>
                  </div>
                  <Badge status={trackedShipment.status} />
                </div>

                {/* Route Map Visual */}
                <div className="mt-5 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-background)] p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-muted-foreground)]">
                    <span className="flex items-center gap-1.5 text-[var(--color-foreground)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                      Central Hub
                    </span>
                    <span>{trackedShipment.destination}</span>
                  </div>

                  <svg
                    viewBox="0 0 400 100"
                    className="mt-3 w-full"
                    role="img"
                    aria-label={`Route map for ${trackedShipment.id}`}
                  >
                    {/* Subtle Grid */}
                    <line x1="0" y1="25" x2="400" y2="25" stroke="#BFDBFE" strokeWidth="1" />
                    <line x1="0" y1="50" x2="400" y2="50" stroke="#BFDBFE" strokeWidth="1" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="#BFDBFE" strokeWidth="1" />

                    {/* Route Path */}
                    <path
                      d="M 24 72 Q 130 16, 210 52 T 376 30"
                      fill="none"
                      stroke="#BFDBFE"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 24 72 Q 130 16, 210 52 T 376 30"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={trackedShipment.status === 'Delivered' ? '400' : '250 400'}
                    />

                    {/* Nodes */}
                    <circle cx="24" cy="72" r="7" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
                    <circle cx="210" cy="52" r="7" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.5" />
                    <circle
                      cx="376"
                      cy="30"
                      r="7"
                      fill={trackedShipment.status === 'Delivered' ? '#16A34A' : '#FFFFFF'}
                      stroke="#2563EB"
                      strokeWidth="2.5"
                    />
                  </svg>

                  <div className="mt-3 grid grid-cols-3 gap-3 border-t border-[var(--color-border)] pt-3 text-xs">
                    <div>
                      <p className="text-[var(--color-muted-foreground)]">Service</p>
                      <p className="mt-0.5 font-bold text-[#0F172A]">
                        {trackedShipment.service}
                      </p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted-foreground)]">Weight</p>
                      <p className="courierms-tabular mt-0.5 font-bold text-[#0F172A]">
                        {trackedShipment.weightKg.toFixed(1)} kg
                      </p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted-foreground)]">ETA</p>
                      <p className="mt-0.5 font-bold text-[#0F172A]">{trackedShipment.eta}</p>
                    </div>
                  </div>
                </div>

                {/* Quick Sample Switcher */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[var(--color-muted-foreground)]">
                    Quick inspect:
                  </span>
                  {MOCK_SHIPMENTS.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTrackedShipment(item)
                        setTrackingQuery(item.id)
                        setLookupError(null)
                      }}
                      className={`courierms-transition courierms-focus cursor-pointer rounded-md border px-2.5 py-1 text-xs font-bold ${
                        trackedShipment.id === item.id
                          ? 'border-[var(--color-primary)] bg-[var(--color-background)] text-[var(--color-primary)]'
                          : 'border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]'
                      }`}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="border-t border-[var(--color-border)] bg-[var(--color-card)] py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
                Courier services built for daily dispatch
              </h2>
              <p className="mt-3 text-base text-[var(--color-muted-foreground)]">
                Choose the delivery tier that matches each order without juggling multiple portals.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <Card surface="tint" interactive>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)]">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[var(--color-foreground)]">
                  Same-Day Express
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  Urgent metro pickups collected within 60 minutes and routed straight to local
                  couriers.
                </p>
              </Card>

              <Card surface="tint" interactive>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[var(--color-foreground)]">
                  Scheduled Fleet
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  Recurring daily van windows for e-commerce warehouses, pharmacies, and retail
                  branches.
                </p>
              </Card>

              <Card surface="tint" interactive>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[var(--color-foreground)]">
                  Verified Handoffs
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  Every delivery includes timestamped recipient signatures, doorstep photos, and
                  instant status updates.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
                How CourierMS works
              </h2>
              <p className="mt-3 text-base text-[var(--color-muted-foreground)]">
                Three steps from order creation to confirmed doorstep delivery.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <Card>
                <div className="flex items-center gap-3">
                  <span className="courierms-tabular flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-muted)] text-sm font-bold text-[var(--color-foreground)]">
                    1
                  </span>
                  <Clock className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-foreground)]">
                  Book a pickup window
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  Enter parcel weight and destination to assign the nearest available driver.
                </p>
              </Card>

              <Card>
                <div className="flex items-center gap-3">
                  <span className="courierms-tabular flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-muted)] text-sm font-bold text-[var(--color-foreground)]">
                    2
                  </span>
                  <Package className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-foreground)]">
                  Print labels &amp; scan
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  Generate 4×6 thermal waybills and scan parcels directly onto the manifest.
                </p>
              </Card>

              <Card>
                <div className="flex items-center gap-3">
                  <span className="courierms-tabular flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-muted)] text-sm font-bold text-[var(--color-foreground)]">
                    3
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-foreground)]">
                  Confirm delivery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  Monitor progress in the dashboard and review proof-of-delivery records in real
                  time.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[12px] bg-[var(--color-foreground)] p-8 text-white shadow-[var(--shadow-lg)] md:flex-row md:items-center md:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to manage your parcel operations?
              </h2>
              <p className="mt-2 text-sm text-[#DBEAFE] sm:text-base">
                Open the dispatch dashboard to review active shipments, daily delivery volume, and
                fleet status.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => onNavigate(dashboardPath)}
              className="shrink-0"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-card)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-sm text-[var(--color-muted-foreground)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-bold text-[var(--color-foreground)]">
            <Package className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <span>CourierMS</span>
          </div>
          <p>Online Courier Management System — Dispatch, labels, and parcel tracking.</p>
        </div>
      </footer>
    </div>
  )
}
