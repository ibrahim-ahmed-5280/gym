import AnimatedCounter from '../animations/AnimatedCounter.jsx'
import { cn } from '../../utils/helpers.js'

/**
 * StatCard — large number + label.
 *
 * Props:
 *   value     (number)   the statistic
 *   suffix    (string)   e.g. '+' or '%'
 *   label     (string)
 *   detail    (string)   optional small text
 *   animate   (boolean)  count up when scrolled into view
 *   variant   'strip' (homepage) | 'panel' (dashboard)
 *   icon      (component) optional Lucide icon (panel variant)
 */
export default function StatCard({ value, suffix = '', label, detail, animate = true, variant = 'strip', icon: Icon, className }) {
  if (variant === 'panel') {
    return (
      <div className={cn('flex flex-col justify-between border border-line bg-coal p-5', className)}>
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
          {Icon && <Icon className="h-4 w-4 text-lime" aria-hidden="true" />}
        </div>
        <p className="mt-5 font-display text-5xl font-extrabold leading-none text-white">
          {value}
          <span className="ml-1 text-2xl text-muted">{suffix}</span>
        </p>
        {detail && <p className="mt-2 text-xs text-muted">{detail}</p>}
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col', className)}>
      <p className="font-display text-[clamp(3.5rem,7vw,6.5rem)] font-extrabold leading-[0.85] text-white">
        {animate ? <AnimatedCounter value={value} /> : value.toLocaleString('en-US')}
        <span className="text-lime">{suffix}</span>
      </p>
      <p className="mt-4 font-display text-lg font-bold uppercase tracking-[0.08em] text-white">{label}</p>
      {detail && <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-muted">{detail}</p>}
    </div>
  )
}
