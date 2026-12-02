import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, Dumbbell, Heart, Home, LayoutDashboard, LogOut, User, X } from 'lucide-react'
import Logo from '../layout/Logo.jsx'
import { cn, initials } from '../../utils/helpers.js'

const PRIMARY = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/sessions', label: 'Sessions', icon: CalendarDays },
  { to: '/dashboard/saved', label: 'Saved workouts', icon: Heart },
  { to: '/profile', label: 'Profile', icon: User },
]
const SECONDARY = [
  { to: '/workouts', label: 'Workout library', icon: Dumbbell },
  { to: '/', label: 'Back to site', icon: Home },
]

function NavItems({ items, onNavigate }) {
  return (
    <ul className="space-y-1">
      {items.map(({ to, label, icon: Icon, end }) => (
        <li key={to}>
          <NavLink
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'relative flex h-11 items-center gap-3 px-4 text-[14px] font-semibold transition-colors',
                isActive ? 'bg-surface text-white' : 'text-muted hover:bg-surface/60 hover:text-white',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute inset-y-0 left-0 w-[3px] bg-lime" aria-hidden="true" />}
                <Icon className={cn('h-[18px] w-[18px]', isActive && 'text-lime')} aria-hidden="true" />
                {label}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

function SidebarContent({ user, onNavigate, onLogout }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[72px] items-center border-b border-line px-5">
        <Logo onClick={onNavigate} />
      </div>
      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-6">
        <p className="mb-3 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/70">Member area</p>
        <NavItems items={PRIMARY} onNavigate={onNavigate} />
        <p className="mb-3 mt-8 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/70">Explore</p>
        <NavItems items={SECONDARY} onNavigate={onNavigate} />
      </nav>
      <div className="border-t border-line p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-lime font-display text-lg font-extrabold text-ink" aria-hidden="true">
            {initials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
          </div>
          <button type="button" onClick={onLogout} className="flex h-10 w-10 items-center justify-center text-muted transition-colors hover:bg-surface hover:text-white" aria-label="Log out">
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * DashboardSidebar — fixed on large screens, a slide-in drawer on mobile.
 * Props: open / onClose (drawer state lives in DashboardLayout), user, onLogout.
 */
export default function DashboardSidebar({ open, onClose, user, onLogout }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-coal lg:block">
        <SidebarContent user={user} onLogout={onLogout} />
      </aside>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
            <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
            <motion.aside
              className="absolute inset-y-0 left-0 w-[min(86vw,300px)] border-r border-line bg-coal"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <button type="button" onClick={onClose} className="absolute right-3 top-4 z-10 flex h-10 w-10 items-center justify-center text-white hover:bg-surface" aria-label="Close menu">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <SidebarContent user={user} onNavigate={onClose} onLogout={onLogout} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
