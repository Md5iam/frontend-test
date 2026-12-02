import { useEffect, useState } from 'react'
import Frontend1Page from './pages/frontend-1/Frontend1Page'
import Frontend2Page from './pages/frontend-2/Frontend2Page'
import Frontend3Page from './pages/frontend-3/Frontend3Page'
import { DashboardPage } from './pages/frontend-4/DashboardPage'
import { HeroPage } from './pages/frontend-4/HeroPage'
import Frontend5Page from './pages/frontend-5/Frontend5Page'
import Frontend6Page from './pages/frontend-6/Frontend6Page'
import HeroOne from '@/components/ui/hero-01'

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export default function App() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  function navigate(to: string) {
    window.history.pushState({}, '', to)
    setPathname(normalizePath(to))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (pathname === '/frontend/1') {
    return <Frontend1Page />
  }

  if (pathname === '/frontend/2') {
    return <Frontend2Page />
  }

  if (pathname === '/frontend/3') {
    return <Frontend3Page />
  }

  if (pathname === '/frontend/5') {
    return <Frontend5Page />
  }

  if (pathname === '/frontend/6') {
    return <Frontend6Page />
  }

  if (pathname === '/frontend/7') {
    return <HeroOne />
  }

  if (pathname === '/frontend/4/dashboard') {
    return <DashboardPage onNavigate={navigate} homePath="/frontend/4" />
  }

  if (pathname === '/frontend/4') {
    return (
      <HeroPage
        onNavigate={navigate}
        homePath="/frontend/4"
        dashboardPath="/frontend/4/dashboard"
      />
    )
  }

  if (pathname === '/dashboard') {
    return <DashboardPage onNavigate={navigate} homePath="/" />
  }

  return <HeroPage onNavigate={navigate} homePath="/" dashboardPath="/dashboard" />
}
