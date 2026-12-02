import { useId } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../utils/helpers.js'

/**
 * SegmentedControl — pick one option from a small set (e.g. Monthly / Yearly).
 * Implemented as a radio group so it is fully keyboard accessible.
 *
 *   <SegmentedControl
 *      options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', badge: '-20%' }]}
 *      value={billing} onChange={setBilling} label="Billing period" />
 */
export default function SegmentedControl({ options, value, onChange, label, tone = 'dark', className }) {
  const id = useId()
  const light = tone === 'light'
  return (
    <div role="radiogroup" aria-label={label} className={cn('inline-flex border p-1', light ? 'border-line-light bg-white' : 'border-line bg-coal', className)}>
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <label
            key={opt.value}
            className={cn(
              'relative flex h-10 cursor-pointer items-center gap-2 px-4 font-display text-[14px] font-bold uppercase tracking-[0.08em] transition-colors duration-200 sm:px-5',
              'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime',
              active ? (light ? 'text-bone' : 'text-ink') : light ? 'text-graphite hover:text-dark' : 'text-muted hover:text-white',
            )}
          >
            <input type="radio" name={id} value={opt.value} checked={active} onChange={() => onChange(opt.value)} className="sr-only" />
            {active && (
              <motion.span
                layoutId={`${id}-thumb`}
                className={cn('absolute inset-0', light ? 'bg-dark' : 'bg-lime')}
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                aria-hidden="true"
              />
            )}
            <span className="relative">{opt.label}</span>
            {opt.badge && (
              <span className={cn('relative px-1.5 py-0.5 text-[10px] tracking-wider', active ? (light ? 'bg-lime text-ink' : 'bg-ink text-lime') : light ? 'bg-dark text-lime' : 'bg-surface text-lime')}>
                {opt.badge}
              </span>
            )}
          </label>
        )
      })}
    </div>
  )
}
