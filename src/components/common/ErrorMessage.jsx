import { AlertTriangle, RotateCcw } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/**
 * ErrorMessage — shown when a request fails. `onRetry` (a function prop)
 * renders a Retry button so the user can recover without reloading.
 */
export default function ErrorMessage({ title = 'Something went wrong', message, onRetry, children, className, compact = false }) {
  return (
    <div role="alert" className={cn('border border-error/40 bg-error/[0.06]', compact ? 'p-4' : 'p-6 sm:p-8', className)}>
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-error/15 text-error">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-bold uppercase tracking-wide text-white">{title}</p>
          {message && <p className="mt-1 text-sm leading-relaxed text-muted">{message}</p>}
          {(onRetry || children) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex h-10 items-center gap-2 border border-white/30 px-4 font-display text-[14px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Retry
                </button>
              )}
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
