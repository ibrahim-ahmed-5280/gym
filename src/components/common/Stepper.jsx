import { Check } from 'lucide-react'
import { cn, pad } from '../../utils/helpers.js'

/**
 * Stepper — progress indicator for multi-step flows (membership, booking).
 * Props: steps (array of strings), current (index), onStepClick (optional fn —
 * lets users jump back to completed steps).
 */
export default function Stepper({ steps, current, onStepClick, className }) {
  return (
    <ol className={cn('grid gap-px bg-line', className)} style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        const clickable = done && onStepClick
        const content = (
          <>
            <span
              className={cn(
                'flex h-7 w-7 shrink-0 items-center justify-center font-display text-sm font-bold',
                done ? 'bg-lime text-ink' : active ? 'bg-white text-ink' : 'bg-surface text-muted',
              )}
            >
              {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : pad(i + 1)}
            </span>
            <span className={cn('hidden truncate text-[12px] font-semibold uppercase tracking-[0.12em] sm:block', active ? 'text-white' : 'text-muted')}>{label}</span>
            <span className="sr-only">
              {label} — {done ? 'completed' : active ? 'current step' : 'not started'}
            </span>
          </>
        )
        return (
          <li key={label} className="bg-coal" aria-current={active ? 'step' : undefined}>
            {clickable ? (
              <button type="button" onClick={() => onStepClick(i)} className="flex w-full items-center gap-3 px-3 py-3.5 text-left transition-colors hover:bg-surface sm:px-4">
                {content}
              </button>
            ) : (
              <div className="flex items-center gap-3 px-3 py-3.5 sm:px-4">{content}</div>
            )}
            <span className={cn('block h-[3px]', done || active ? 'bg-lime' : 'bg-transparent')} aria-hidden="true" />
          </li>
        )
      })}
    </ol>
  )
}
