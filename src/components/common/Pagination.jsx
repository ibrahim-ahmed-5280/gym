import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/** Build a compact page list: [1, '…', 4, 5, 6, '…', 12] */
function getPages(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = new Set([1, total, current, current - 1, current + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const result = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push(`gap-${p}`)
    result.push(p)
  })
  return result
}

/**
 * Pagination — controlled by the parent:
 *   <Pagination page={page} totalPages={8} onPageChange={setPage} />
 */
export default function Pagination({ page, totalPages, onPageChange, tone = 'dark', className }) {
  if (totalPages <= 1) return null
  const light = tone === 'light'
  const base = cn(
    'flex h-11 min-w-11 items-center justify-center border px-3 font-display text-[15px] font-bold tabular-nums transition-colors duration-200 disabled:pointer-events-none disabled:opacity-30',
    light ? 'border-line-light text-dark hover:border-dark' : 'border-line text-white hover:border-white',
  )

  return (
    <nav aria-label="Pagination" className={cn('flex flex-wrap items-center justify-center gap-2', className)}>
      <button type="button" className={base} onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page">
        <ChevronLeft className="h-4 w-4" />
      </button>
      {getPages(page, totalPages).map((p) =>
        typeof p === 'string' ? (
          <span key={p} className={cn('px-1', light ? 'text-graphite' : 'text-muted')} aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            aria-current={p === page ? 'page' : undefined}
            aria-label={`Page ${p}`}
            className={cn(base, p === page && (light ? '!border-dark !bg-dark !text-bone' : '!border-lime !bg-lime !text-ink'))}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" className={base} onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next page">
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}
