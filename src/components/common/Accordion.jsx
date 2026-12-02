import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn, pad } from '../../utils/helpers.js'

/**
 * Accordion — FAQ list where each answer expands/collapses.
 *
 * Props:
 *   items          array of { q, a }
 *   allowMultiple  boolean — can several panels be open at once?
 *   tone           'dark' | 'light'
 *   numbered       boolean — show 01, 02… before each question
 *
 * State: an array of open indexes (useState). The smooth height animation
 * uses the CSS grid-template-rows 0fr -> 1fr technique (no JS measuring).
 */
export default function Accordion({ items, allowMultiple = false, tone = 'dark', numbered = true, defaultOpen = 0 }) {
  const baseId = useId()
  const [openItems, setOpenItems] = useState(defaultOpen === null ? [] : [defaultOpen])

  function toggle(index) {
    setOpenItems((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index)
      return allowMultiple ? [...prev, index] : [index]
    })
  }

  const light = tone === 'light'

  return (
    <div className={cn('border-t', light ? 'border-line-light' : 'border-line')}>
      {items.map((item, index) => {
        const isOpen = openItems.includes(index)
        const buttonId = `${baseId}-btn-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div key={item.q} className={cn('border-b', light ? 'border-line-light' : 'border-line')}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className={cn(
                  'group flex w-full items-center gap-5 py-6 text-left transition-colors duration-200',
                  light ? 'text-dark' : 'text-white',
                )}
              >
                {numbered && (
                  <span className={cn('font-display text-sm font-semibold tabular-nums', light ? 'text-graphite' : 'text-muted')}>{pad(index + 1)}</span>
                )}
                <span className="flex-1 font-display text-xl font-semibold uppercase tracking-wide sm:text-2xl">{item.q}</span>
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300',
                    isOpen
                      ? light ? 'rotate-45 border-dark bg-dark text-bone' : 'rotate-45 border-lime bg-lime text-ink'
                      : light ? 'border-line-light group-hover:border-dark' : 'border-line group-hover:border-white',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn('grid transition-[grid-template-rows] duration-300 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className={cn('max-w-3xl pb-7 text-[15px] leading-relaxed', numbered && 'pl-10', light ? 'text-graphite' : 'text-muted')}>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
