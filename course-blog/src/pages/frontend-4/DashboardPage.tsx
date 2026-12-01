import { useState } from 'react'
import {
  Bell,
  CheckCircle2,
  Clock,
  Menu,
  Package,
  Plus,
  Search,
  Truck,
} from 'lucide-react'
import './courierms.css'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { Sidebar, type SidebarSection } from './components/Sidebar'
import { Table } from './components/Table'
import {
  DELIVERIES_OVER_TIME,
  MOCK_SHIPMENTS,
  type ShipmentStatus,
} from './mockData'

interface DashboardPageProps {
  onNavigate: (path: string) => void
  homePath: string
}

type StatusFilter = 'All' | ShipmentStatus

const STATUS_FILTERS: StatusFilter[] = [
  'All',
  'In Transit',
  'Delivered',
  'Pending',
  'Delayed',
]

export function DashboardPage({ onNavigate, homePath }: DashboardPageProps) {
  const [activeSection, setActiveSection] = useState<SidebarSection>('overview')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDay, setSelectedDay] = useState<string>('Fri')
  const [createdNotice, setCreatedNotice] = useState<string | null>(null)

  const filteredShipments = MOCK_SHIPMENTS.filter((shipment) => {
    const matchesStatus = statusFilter === 'All' || shipment.status === statusFilter
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      shipment.id.toLowerCase().includes(q) ||
      shipment.recipient.toLowerCase().includes(q) ||
      shipment.destination.toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })

  const maxChartValue = Math.max(...DELIVERIES_OVER_TIME.map((d) => d.dispatched))
  const activeDayPoint =
    DELIVERIES_OVER_TIME.find((d) => d.day === selectedDay) ?? DELIVERIES_OVER_TIME[4]

  return (
    <div className="courierms-root flex min-h-screen">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onNavigateHome={() => onNavigate(homePath)}
        homePath={homePath}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="courierms-transition courierms-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-foreground)] hover:bg-[var(--color-muted)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[var(--color-foreground)] sm:text-xl">
                Dispatch Overview
              </h1>
              <p className="hidden text-xs text-[var(--color-muted-foreground)] sm:block">
                Sample operations data for local and regional parcel routes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracking ID or recipient"
                aria-label="Search shipments"
                className="courierms-transition courierms-focus w-64 rounded-lg border border-[#CBD5E1] bg-[var(--color-card)] py-2 pr-3 pl-9 text-sm text-[#0F172A] placeholder:text-[var(--color-muted-foreground)] focus:border-[var(--color-primary)]"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="courierms-transition courierms-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-foreground)] hover:bg-[var(--color-muted)]"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </button>

            <Button
              variant="primary"
              size="sm"
              onClick={() =>
                setCreatedNotice('New pickup draft opened for Metro North courier zone.')
              }
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">New Shipment</span>
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {createdNotice && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-4 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm font-semibold text-[var(--color-foreground)] shadow-[var(--shadow-sm)]"
            >
              <span>{createdNotice}</span>
              <button
                type="button"
                onClick={() => setCreatedNotice(null)}
                className="courierms-focus cursor-pointer text-xs font-bold text-[var(--color-primary)] underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Stat Cards */}
          <section aria-label="Parcel summary metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--color-muted-foreground)]">
                  Total Parcels
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-background)] text-[var(--color-primary)]">
                  <Package className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="courierms-tabular courierms-heading mt-3 text-3xl font-bold text-[#0F172A]">
                1,284
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--color-muted-foreground)]">
                +8.4% vs last week
              </p>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--color-muted-foreground)]">
                  In Transit
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1E40AF]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="courierms-tabular courierms-heading mt-3 text-3xl font-bold text-[#0F172A]">
                342
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--color-muted-foreground)]">
                18 active courier vans
              </p>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--color-muted-foreground)]">
                  Delivered
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="courierms-tabular courierms-heading mt-3 text-3xl font-bold text-[#0F172A]">
                879
              </p>
              <p className="mt-1 text-xs font-semibold text-[#166534]">
                97.2% on-time handoff
              </p>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[var(--color-muted-foreground)]">
                  Pending
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDD5] text-[#9A3412]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="courierms-tabular courierms-heading mt-3 text-3xl font-bold text-[#0F172A]">
                63
              </p>
              <p className="mt-1 text-xs font-semibold text-[#9A3412]">
                Awaiting afternoon pickup
              </p>
            </Card>
          </section>

          {/* Chart: Deliveries Over Time */}
          <section aria-label="Deliveries over time" className="mt-6">
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
                <div>
                  <h2 className="text-lg font-bold text-[var(--color-foreground)]">
                    Deliveries Over Time
                  </h2>
                  <p className="mt-0.5 text-sm text-[var(--color-muted-foreground)]">
                    Weekly parcel volume comparing dispatched vs. delivered orders
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-2 text-[#0F172A]">
                    <span
                      className="h-3 w-3 rounded-sm bg-[var(--color-border)]"
                      aria-hidden="true"
                    />
                    Dispatched
                  </span>
                  <span className="flex items-center gap-2 text-[#0F172A]">
                    <span
                      className="h-3 w-3 rounded-sm bg-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    Delivered
                  </span>
                  <span className="courierms-tabular rounded-md bg-[var(--color-background)] px-2.5 py-1 text-[var(--color-foreground)]">
                    {activeDayPoint.day}: {activeDayPoint.delivered} / {activeDayPoint.dispatched}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-4" style={{ height: '210px' }}>
                {DELIVERIES_OVER_TIME.map((point) => {
                  const dispatchedPct = Math.round((point.dispatched / maxChartValue) * 100)
                  const deliveredPct = Math.round((point.delivered / maxChartValue) * 100)
                  const isSelected = point.day === selectedDay
                  return (
                    <button
                      key={point.day}
                      type="button"
                      onClick={() => setSelectedDay(point.day)}
                      className="courierms-focus group flex h-full cursor-pointer flex-col items-center justify-end gap-2 rounded-lg p-1"
                    >
                      <div className="flex h-full w-full items-end justify-center gap-1.5">
                        <div
                          className="courierms-transition w-3 rounded-t-md bg-[var(--color-border)] sm:w-5"
                          style={{ height: `${dispatchedPct}%` }}
                          title={`${point.day} Dispatched: ${point.dispatched}`}
                        />
                        <div
                          className={`courierms-transition w-3 rounded-t-md sm:w-5 ${
                            isSelected
                              ? 'bg-[var(--color-accent)]'
                              : 'bg-[var(--color-primary)] group-hover:bg-[var(--color-foreground)]'
                          }`}
                          style={{ height: `${deliveredPct}%` }}
                          title={`${point.day} Delivered: ${point.delivered}`}
                        />
                      </div>
                      <span
                        className={`text-xs font-bold ${
                          isSelected
                            ? 'text-[var(--color-accent)]'
                            : 'text-[var(--color-muted-foreground)]'
                        }`}
                      >
                        {point.day}
                      </span>
                    </button>
                  )
                })}
              </div>
            </Card>
          </section>

          {/* Recent Shipments Table */}
          <section aria-label="Recent shipments" className="mt-6">
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-[var(--color-foreground)]">
                  Recent Shipments
                </h2>
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Filter by status or search by tracking ID and destination
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {STATUS_FILTERS.map((filter) => {
                  const active = statusFilter === filter
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setStatusFilter(filter)}
                      className={`courierms-transition courierms-focus cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold ${
                        active
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                          : 'border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]'
                      }`}
                    >
                      {filter}
                    </button>
                  )
                })}
              </div>
            </div>

            <Table shipments={filteredShipments} />
          </section>
        </main>
      </div>
    </div>
  )
}
