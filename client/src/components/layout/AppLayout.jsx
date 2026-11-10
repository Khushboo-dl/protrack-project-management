import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Info, Menu } from 'lucide-react'
import Sidebar, { NAV_ITEMS } from './Sidebar.jsx'

export default function AppLayout() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const location = useLocation()
  const currentPage = NAV_ITEMS.find((item) => location.pathname.startsWith(item.to))

  useEffect(() => {
    setIsNavOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-zinc-50/60">
      <Sidebar isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-zinc-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsNavOpen(true)}
              className="rounded-md p-2 text-zinc-600 hover:bg-zinc-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={20} strokeWidth={2} />
            </button>
            <p className="text-sm font-medium text-zinc-900">{currentPage?.label ?? 'ProTrack'}</p>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-warning-50 px-3 py-1 text-xs font-medium text-warning-700 ring-1 ring-inset ring-amber-200 sm:inline-flex">
            <Info size={13} strokeWidth={2} aria-hidden="true" />
            Sample data, not saved
          </span>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
