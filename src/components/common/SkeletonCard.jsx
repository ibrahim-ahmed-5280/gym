import { cn } from '../../utils/helpers.js'

/**
 * SkeletonCard — placeholder shown while real data is loading.
 * It mirrors the shape of the card it replaces to avoid layout shift.
 */
export default function SkeletonCard({ variant = 'exercise', className }) {
  if (variant === 'list') {
    return (
      <div className={cn('flex animate-pulse items-center gap-4 border-b border-line py-5', className)} aria-hidden="true">
        <div className="h-10 w-10 bg-surface" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-2/3 bg-surface" />
          <div className="h-3 w-1/3 bg-surface" />
        </div>
      </div>
    )
  }
  return (
    <div className={cn('flex h-full min-h-[260px] animate-pulse flex-col border border-line bg-coal p-6', className)} aria-hidden="true">
      <div className="flex justify-between">
        <div className="h-3 w-10 bg-surface" />
        <div className="h-8 w-8 bg-surface" />
      </div>
      <div className="mt-10 h-7 w-3/4 bg-surface" />
      <div className="mt-3 h-3 w-1/2 bg-surface" />
      <div className="mt-auto flex gap-2 pt-8">
        <div className="h-6 w-16 bg-surface" />
        <div className="h-6 w-20 bg-surface" />
      </div>
    </div>
  )
}
