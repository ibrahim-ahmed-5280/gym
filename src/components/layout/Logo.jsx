import { Link } from 'react-router-dom'
import { cn } from '../../utils/helpers.js'

/** The IRONCORE brand mark: a minimal barbell plate glyph */
export function BrandMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={cn('h-8 w-8', className)} aria-hidden="true">
      <rect width="32" height="32" fill="#D7FA00" />
      <path d="M7 9h4v14H7zM21 9h4v14h-4zM11 14h10v4H11z" fill="#0A0A0A" />
    </svg>
  )
}

/**
 * Logo — custom wordmark. `tone` switches the text colour for light sections.
 * `onClick` lets the mobile menu close itself after navigation.
 */
export default function Logo({ tone = 'dark', onClick, className }) {
  return (
    <Link to="/" onClick={onClick} className={cn('group inline-flex items-center gap-3', className)} aria-label="IRONCORE Fitness — home">
      <BrandMark className="transition-transform duration-300 group-hover:rotate-90" />
      <span className={cn('font-display text-[1.6rem] font-extrabold uppercase leading-none tracking-[0.02em]', tone === 'light' ? 'text-dark' : 'text-white')}>
        Iron<span className={tone === 'light' ? 'text-dark' : 'text-lime'}>core</span>
      </span>
    </Link>
  )
}
