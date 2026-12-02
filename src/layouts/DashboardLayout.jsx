import { Suspense, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Menu, Plus } from 'lucide-react'
import DashboardSidebar from '../components/dashboard/DashboardSidebar.jsx'
import ScrollToTop from '../components/layout/ScrollToTop.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useEscapeKey, useLockBodyScroll } from '../hooks/useUI.js'

const TITLES = {
  '/dashboard': 'Overview',
  '/dashboard/sessions': 'Sessions',
  '/dashboard/saved': 'Saved workouts',
}

/**
 * DashboardLayout — app-style layout with a sidebar for the member area.
 * It is a protected, NESTED layout route: /dashboard, /dashboard/saved and
 * /dashboard/sessions all render inside its <Outlet />.
 */
export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useLockBodyScroll(menuOpen)
  useEscapeKey(() => setMenuOpen(false), menuOpen)

  function handleLogout() {
    setMenuOpen(false)
    logout()
    toast('Logged out.')
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-svh bg-ink">
      <ScrollToTop />
      <a href="#dashboard-main" className="sr-only z-[200] bg-lime px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <DashboardSidebar open={menuOpen} onClose={() => setMenuOpen(false)} user={user} onLogout={handleLogout} />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-ink">
          <div className="flex h-[72px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setMenuOpen(true)} className="-ml-2 flex h-11 w-11 items-center justify-center text-white hover:bg-surface lg:hidden" aria-label="Open dashboard menu" aria-expanded={menuOpen}>
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Dashboard</p>
                <p className="font-display text-2xl font-extrabold uppercase leading-none text-white">{TITLES[pathname] ?? 'Dashboard'}</p>
              </div>
            </div>
            <Link
              to="/booking"
              className="inline-flex h-10 items-center gap-2 bg-lime px-4 font-display text-[14px] font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-lime-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Book session</span>
              <span className="sm:hidden">Book</span>
            </Link>
          </div>
        </header>

        <main id="dashboard-main" tabIndex={-1} className="px-5 py-8 outline-none sm:px-8 lg:py-10">
          <Suspense fallback={<LoadingSpinner label="Loading" className="py-24" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
