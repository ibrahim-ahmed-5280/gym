import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import PrimaryButton from '../common/PrimaryButton.jsx'
import { MORE_LINKS, NAV_LINKS, SITE } from '../../data/content.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useEscapeKey, useLockBodyScroll } from '../../hooks/useUI.js'
import { cn, pad } from '../../utils/helpers.js'

/**
 * MobileMenu — full-screen slide-in navigation for phones and tablets.
 *
 * Props: open (boolean), onClose (function)
 * - Locks body scroll while open (useLockBodyScroll)
 * - Escape closes the menu
 * - Focus moves to the first link when opened
 * - Every link calls onClose, so the menu closes after navigation
 */
export default function MobileMenu({ open, onClose }) {
  const { user } = useAuth()
  const firstLinkRef = useRef(null)
  useLockBodyScroll(open)
  useEscapeKey(onClose, open)

  useEffect(() => {
    if (open) firstLinkRef.current?.focus()
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          key="mobile-menu"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-ink xl:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex min-h-full flex-col py-8">
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}
              className="flex flex-col"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.li key={link.to} variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }} className="border-b border-line">
                  <NavLink
                    ref={i === 0 ? firstLinkRef : undefined}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn('group flex items-baseline gap-4 py-4 transition-colors', isActive ? 'text-lime' : 'text-white hover:text-lime')
                    }
                  >
                    <span className="font-display text-sm font-semibold text-muted">{pad(i + 1)}</span>
                    <span className="font-display text-[2.6rem] font-extrabold uppercase leading-none sm:text-6xl">{link.label}</span>
                    <ArrowUpRight className="ml-auto h-6 w-6 self-center opacity-40 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>

            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
              {MORE_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} onClick={onClose} className="block py-1 text-sm font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-white">
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to={user ? '/profile' : '/login'} onClick={onClose} className="block py-1 text-sm font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-white">
                  {user ? 'My Profile' : 'Login'}
                </NavLink>
              </li>
            </ul>

            <div className="mt-auto pt-10">
              <PrimaryButton to="/membership" size="lg" fullWidth onClick={onClose}>
                Join now
              </PrimaryButton>
              <p className="mt-6 text-sm text-muted">
                {SITE.phone} · {SITE.email}
                <span className="block text-xs opacity-70">Demo contact details</span>
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
