import {
  ArrowLeft,
  BarChart3,
  LayoutDashboard,
  MapPin,
  Package,
  Settings,
  Truck,
  X,
} from 'lucide-react'

export type SidebarSection = 'overview' | 'shipments' | 'routes' | 'fleet' | 'settings'

interface SidebarProps {
  activeSection: SidebarSection
  onSelectSection: (section: SidebarSection) => void
  onNavigateHome: () => void
  homePath: string
  mobileOpen: boolean
  onCloseMobile: () => void
}

const NAV_ITEMS: { id: SidebarSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'shipments', label: 'Shipments', icon: Package },
  { id: 'routes', label: 'Live Routes', icon: MapPin },
  { id: 'fleet', label: 'Couriers', icon: Truck },
  { id: 'settings', label: 'Analytics', icon: BarChart3 },
]

export function Sidebar({
  activeSection,
  onSelectSection,
  onNavigateHome,
  homePath,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const sidebarBody = (
    <div className="flex h-full flex-col justify-between bg-[var(--color-card)] p-4">
      <div>
        <div className="flex items-center justify-between px-2 py-2">
          <a
            href={homePath}
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome()
            }}
            className="courierms-focus flex cursor-pointer items-center gap-2.5 rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)]">
              <Package className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="courierms-heading text-lg font-bold text-[var(--color-foreground)]">
              CourierMS
            </span>
          </a>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="courierms-focus flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Dashboard navigation" className="mt-6 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = item.id === activeSection
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id)
                  onCloseMobile()
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`courierms-transition courierms-focus flex w-full cursor-pointer items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)]'
                    : 'text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
        <button
          type="button"
          onClick={() => {
            onSelectSection('settings')
            onCloseMobile()
          }}
          className="courierms-transition courierms-focus flex w-full cursor-pointer items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]"
        >
          <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Preferences</span>
        </button>

        <a
          href={homePath}
          onClick={(e) => {
            e.preventDefault()
            onNavigateHome()
          }}
          className="courierms-transition courierms-focus flex w-full cursor-pointer items-center gap-3 rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm font-semibold text-[var(--color-foreground)] hover:bg-[var(--color-background)]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to Landing</span>
        </a>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[var(--color-border)] lg:block">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 border-r border-[var(--color-border)] shadow-[var(--shadow-xl)]">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  )
}
