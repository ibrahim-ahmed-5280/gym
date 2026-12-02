import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/** Text link with an animated underline and arrow — used for "View all" style links */
export default function ArrowLink({ to, children, tone = 'dark', className }) {
  return (
    <Link
      to={to}
      className={cn(
        'group/link inline-flex items-center gap-2 font-display text-[15px] font-bold uppercase tracking-[0.08em]',
        tone === 'dark' ? 'text-white' : 'text-dark',
        className,
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover/link:scale-x-100" />
      </span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
    </Link>
  )
}
