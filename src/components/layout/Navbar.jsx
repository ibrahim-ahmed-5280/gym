import { useCallback, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, LayoutDashboard, UserRound } from 'lucide-react'
import Logo from './Logo.jsx'
import MobileMenu from './MobileMenu.jsx'
import PrimaryButton from '../common/PrimaryButton.jsx'
import { MORE_LINKS, NAV_LINKS } from '../../data/content.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useClickOutside, useEscapeKey, useScrolled } from '../../hooks/useUI.js'
import { cn } from '../../utils/helpers.js'

/**
 * Navbar — sticky header.
 *  - transparent over the hero, solid once the page is scrolled (useScrolled)
 *  - NavLink gives us `isActive` to draw the animated active indicator
 *  - "More" is an accessible dropdown (aria-expanded, Escape, click outside)
 *  - below 1280px the links move into <MobileMenu />
 */
export default function Navbar() {
  const scrolled = useScrolled(24)
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef(null)
  const moreButtonRef = useRef(null)

  const closeMore = useCallback(() => setMoreOpen(false), [])
  const closeMoreAndFocus = useCallback(() => {
    setMoreOpen(false)
    moreButtonRef.current?.focus()
  }, [])
  useClickOutside(moreRef, closeMore, moreOpen)
  useEscapeKey(closeMoreAndFocus, moreOpen)

  const solid = scrolled || menuOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        solid ? 'border-line bg-ink' : 'border-transparent bg-transparent',
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo onClick={() => setMenuOpen(false)} />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'group relative flex h-[72px] items-center px-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200',
                      isActive ? 'text-white' : 'text-white/65 hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {/* hover underline */}
                      <span className="absolute inset-x-3.5 bottom-5 h-px origin-left scale-x-0 bg-white/60 transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
                      {/* active indicator slides between links */}
                      {isActive && (
                        <motion.span layoutId="nav-active" className="absolute inset-x-3.5 bottom-0 h-[3px] bg-lime" transition={{ type: 'spring', stiffness: 420, damping: 36 }} aria-hidden="true" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}

            <li ref={moreRef} className="relative">
              <button
                ref={moreButtonRef}
                type="button"
                aria-expanded={moreOpen}
                aria-controls="nav-more-menu"
                onClick={() => setMoreOpen((v) => !v)}
                className="flex h-[72px] items-center gap-1 px-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white aria-expanded:text-white"
              >
                More
                <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', moreOpen && 'rotate-180')} aria-hidden="true" />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.ul
                    id="nav-more-menu"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full w-80 border border-line bg-coal p-2"
                  >
                    {MORE_LINKS.map((link) => (
                      <li key={link.to}>
                        <NavLink
                          to={link.to}
                          onClick={closeMore}
                          className={({ isActive }) => cn('group flex flex-col px-4 py-3 transition-colors hover:bg-surface', isActive && 'bg-surface')}
                        >
                          <span className="font-display text-lg font-bold uppercase tracking-wide text-white group-hover:text-lime">{link.label}</span>
                          <span className="text-xs text-muted">{link.description}</span>
                        </NavLink>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={user ? '/dashboard' : '/login'}
            className="hidden h-10 items-center gap-2 px-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-white sm:flex"
          >
            {user ? <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> : <UserRound className="h-4 w-4" aria-hidden="true" />}
            {user ? 'Dashboard' : 'Login'}
          </Link>
          <PrimaryButton to="/membership" size="sm" className="hidden sm:inline-flex">
            Join now
          </PrimaryButton>

          {/* Animated hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="relative flex h-11 w-11 items-center justify-center border border-line bg-ink/60 xl:hidden"
          >
            <motion.span
              className="absolute h-[2px] w-5 bg-white"
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.span
              className="absolute h-[2px] bg-white"
              animate={menuOpen ? { rotate: -45, y: 0, width: 20 } : { rotate: 0, y: 4, width: 14 }}
              style={{ x: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
