import { useId } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/**
 * SearchInput — controlled search field with a clear button.
 *   <SearchInput value={query} onChange={setQuery} placeholder="Search programs" />
 * Note: onChange receives the string value (not the event) for convenience.
 */
export default function SearchInput({ value, onChange, placeholder = 'Search', label = 'Search', tone = 'dark', className }) {
  const id = useId()
  const light = tone === 'light'
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search className={cn('pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2', light ? 'text-graphite' : 'text-muted')} aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className={cn(
          'h-12 w-full border pl-11 pr-11 text-[15px] outline-none transition-colors duration-200 [&::-webkit-search-cancel-button]:hidden',
          light
            ? 'border-line-light bg-white text-dark placeholder:text-graphite/70 focus:border-dark'
            : 'border-line bg-coal text-white placeholder:text-muted/70 hover:border-white/30 focus:border-lime',
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className={cn('absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors', light ? 'text-graphite hover:text-dark' : 'text-muted hover:text-white')}
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
