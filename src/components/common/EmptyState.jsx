import { SearchX } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/**
 * EmptyState — friendly message when a list has no results.
 * `icon` is a component passed as a prop; `children` holds optional actions.
 */
export default function EmptyState({ icon: Icon = SearchX, title, description, children, tone = 'dark', className }) {
  const light = tone === 'light'
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center border border-dashed px-6 py-16 text-center',
        light ? 'border-line-light text-dark' : 'border-line text-white',
        className,
      )}
    >
      <span className={cn('mb-6 flex h-14 w-14 items-center justify-center', light ? 'bg-dark text-lime' : 'bg-surface text-lime')}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="font-display text-3xl font-bold uppercase tracking-wide">{title}</p>
      {description && <p className={cn('mt-2 max-w-md text-[15px] leading-relaxed', light ? 'text-graphite' : 'text-muted')}>{description}</p>}
      {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}
