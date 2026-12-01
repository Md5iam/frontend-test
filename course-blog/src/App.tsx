import { useEffect, useState } from 'react'
import Frontend1Page from './pages/frontend-1/Frontend1Page'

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
  }

  if (pathname === '/frontend/1') {
    return <Frontend1Page />
  }

  return (
    <main className="min-h-screen bg-[#E8DCC7] p-8 text-[#3A2E24]">
      <div className="mx-auto max-w-xl rounded-[24px] border border-[#B08B6E] bg-[#D4B895]/60 p-8">
        <h1 className="text-2xl font-bold">Frontend Test Routes</h1>
        <p className="mt-2 text-sm text-[#5E4E3E]">
          Select a route to preview its page.
        </p>
        <ul className="mt-6 space-y-2">
          <li>
            <a
              href="/frontend/1"
              onClick={(e) => {
                e.preventDefault()
                navigate('/frontend/1')
              }}
              className="inline-block rounded-[16px] bg-[#606C38] px-4 py-2 text-sm font-medium text-[#E8DCC7] hover:bg-[#4E582D]"
            >
              /frontend/1 — Online Courier Management Hero
            </a>
          </li>
        </ul>
      </div>
    </main>
  )
}
