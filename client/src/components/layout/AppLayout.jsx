import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {  LogOut, Menu } from 'lucide-react'
import Sidebar, { NAV_ITEMS } from './Sidebar.jsx'

export default function AppLayout() {
  const [isNavOpen, setIsNavOpen] = useState(false)
    const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('protrack_token')
    localStorage.removeItem('protrack_user')
    navigate('/login', { replace: true })
  }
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
          <div className="flex items-center gap-3">


  <button
    type="button"
    onClick={handleLogout}
    className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
  >
    <LogOut size={16} />
    Logout
  </button>
</div>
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
