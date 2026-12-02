import { cn } from '../../utils/helpers.js'

/**
 * LoadingSpinner — square, on-brand loader.
 * role="status" announces the label to screen readers.
 */
export default function LoadingSpinner({ label = 'Loading', size = 'md', className, fullPage = false }) {
  const box = size === 'sm' ? 'h-5 w-5 border-2' : size === 'lg' ? 'h-12 w-12 border-[3px]' : 'h-8 w-8 border-[3px]'
  return (
    <div role="status" className={cn('flex flex-col items-center justify-center gap-4', fullPage && 'min-h-[70svh]', className)}>
      <span className={cn('animate-spin border-lime border-t-transparent', box)} aria-hidden="true" />
      <span className={cn(fullPage ? 'eyebrow text-muted' : 'sr-only')}>{label}</span>
    </div>
  )
}
