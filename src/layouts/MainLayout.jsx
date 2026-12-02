import { Suspense } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import ScrollToTop from '../components/layout/ScrollToTop.jsx'
import PageTransition from '../components/animations/PageTransition.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'
import { scrollToTopInstant } from '../utils/helpers.js'

/**
 * MainLayout — the shared layout for public pages (a "layout route").
 *
 * <Outlet /> is where React Router renders the matched child route.
 * We use useOutlet() (the hook version of <Outlet />) so the current page
 * element can be keyed by URL and animated with <AnimatePresence>:
 * the old page fades out, the scroll resets, then the new page fades in.
 *
 * <Suspense> shows a loader while a lazily-loaded page chunk downloads.
 */
export default function MainLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] bg-lime px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollToTop mode="mount" />
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-svh outline-none">
        <AnimatePresence mode="wait" onExitComplete={scrollToTopInstant}>
          <PageTransition key={location.pathname}>
            <Suspense fallback={<LoadingSpinner fullPage label="Loading page" />}>{outlet}</Suspense>
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
