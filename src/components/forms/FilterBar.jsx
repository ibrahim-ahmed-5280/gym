import { cn } from '../../utils/helpers.js'

/**
 * FilterBar — a row of toggle "chips" for filtering lists.
 *
 * Props:
 *   options   array of strings (rendered with .map)
 *   value     currently selected option ('All' means no filter)
 *   onChange  function called with the clicked option
 *   counts    optional object { option: number } shown next to labels
 *   label     accessible group label
 *
 * Each chip is a real <button> with aria-pressed, so state is not
 * communicated by colour alone.
 */
export default function FilterBar({ options, value, onChange, counts, label = 'Filter', allLabel = 'All', tone = 'dark', className }) {
  const light = tone === 'light'
  const all = [allLabel, ...options]
  return (
    <div role="group" aria-label={label} className={cn('no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0', className)}>
      {all.map((option) => {
        const active = value === option
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              'inline-flex h-10 shrink-0 items-center gap-2 border px-4 font-display text-[14px] font-bold uppercase tracking-[0.08em] transition-colors duration-200',
              active
                ? light ? 'border-dark bg-dark text-bone' : 'border-lime bg-lime text-ink'
                : light ? 'border-line-light text-graphite hover:border-dark hover:text-dark' : 'border-line text-muted hover:border-white/50 hover:text-white',
            )}
          >
            {option}
            {counts && counts[option] !== undefined && <span className="text-[11px] font-semibold opacity-60">{counts[option]}</span>}
          </button>
        )
      })}
    </div>
  )
}
