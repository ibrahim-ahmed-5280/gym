import { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Logo from '../components/layout/Logo.jsx'
import ScrollToTop from '../components/layout/ScrollToTop.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'

/**
 * AuthLayout — a minimal layout for Login and Register.
 * No main navigation, so the user can focus on the form.
 */
export default function AuthLayout() {
  return (
    <div className="min-h-svh bg-ink">
      <ScrollToTop />
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to site
          </Link>
        </div>
      </header>
      <main id="main">
        <Suspense fallback={<LoadingSpinner fullPage />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
