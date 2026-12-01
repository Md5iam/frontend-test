import { useState } from 'react'
import { Menu, Package, X } from 'lucide-react'
import { Button } from './Button'

interface NavbarProps {
  onNavigate: (path: string) => void
  dashboardPath: string
  homePath: string
}

export function Navbar({ onNavigate, dashboardPath, homePath }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-card)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href={homePath}
          onClick={(e) => {
            e.preventDefault()
            onNavigate(homePath)
          }}
          className="courierms-focus flex cursor-pointer items-center gap-2.5 rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)]">
            <Package className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="courierms-heading text-xl font-bold tracking-tight text-[var(--color-foreground)]">
            CourierMS
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-semibold text-[var(--color-muted-foreground)] md:flex">
          <a
            href="#services"
            className="courierms-transition courierms-focus rounded-md px-2 py-1 hover:text-[var(--color-primary)]"
          >
            Services
          </a>
          <a
            href="#how-it-works"
            className="courierms-transition courierms-focus rounded-md px-2 py-1 hover:text-[var(--color-primary)]"
          >
            How it works
          </a>
          <a
            href={dashboardPath}
            onClick={(e) => {
              e.preventDefault()
              onNavigate(dashboardPath)
            }}
            className="courierms-transition courierms-focus rounded-md px-2 py-1 hover:text-[var(--color-primary)]"
          >
            Dashboard
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate(dashboardPath)}
          >
            Login
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate(dashboardPath)}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="courierms-transition courierms-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-foreground)] hover:bg-[var(--color-muted)] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-card)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2 text-sm font-semibold text-[var(--color-foreground)]">
            <a
              href="#services"
              onClick={() => setMobileOpen(false)}
              className="courierms-focus rounded-lg px-3 py-2.5 hover:bg-[var(--color-muted)]"
            >
              Services
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="courierms-focus rounded-lg px-3 py-2.5 hover:bg-[var(--color-muted)]"
            >
              How it works
            </a>
            <a
              href={dashboardPath}
              onClick={(e) => {
                e.preventDefault()
                setMobileOpen(false)
                onNavigate(dashboardPath)
              }}
              className="courierms-focus rounded-lg px-3 py-2.5 hover:bg-[var(--color-muted)]"
            >
              Dashboard
            </a>
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--color-border)] pt-4">
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => {
                setMobileOpen(false)
                onNavigate(dashboardPath)
              }}
            >
              Login
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => {
                setMobileOpen(false)
                onNavigate(dashboardPath)
              }}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
