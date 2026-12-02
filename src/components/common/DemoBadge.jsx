import { Info } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/**
 * DemoBadge — makes demonstration content explicit (statistics, testimonials,
 * payments, bookings…). Honesty is part of the design system.
 */
export default function DemoBadge({ children = 'Demo content', tone = 'dark', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.16em]',
        tone === 'light' ? 'border-dark/20 text-graphite' : 'border-white/20 text-muted',
        className,
      )}
    >
      <Info className="h-3 w-3" aria-hidden="true" />
      {children}
    </span>
  )
}
