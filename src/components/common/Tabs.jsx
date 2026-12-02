import { useId, useRef } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../utils/helpers.js'

/**
 * Tabs — accessible tab list (WAI-ARIA tabs pattern).
 *
 * This is a CONTROLLED component: the parent owns the state.
 *   const [tab, setTab] = useState('info')
 *   <Tabs tabs={[{ id: 'info', label: 'Info' }]} value={tab} onChange={setTab}>
 *     ...content for the active tab (children)...
 *   </Tabs>
 *
 * Arrow keys move between tabs; the active indicator slides using a
 * shared Motion layoutId.
 */
export default function Tabs({ tabs, value, onChange, tone = 'dark', children, className, listClassName, label = 'Tabs' }) {
  const baseId = useId()
  const listRef = useRef(null)
  const light = tone === 'light'

  function handleKeyDown(event, index) {
    let next = null
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = tabs.length - 1
    if (next === null) return
    event.preventDefault()
    onChange(tabs[next].id)
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus()
  }

  return (
    <div className={className}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className={cn('no-scrollbar flex gap-1 overflow-x-auto border-b', light ? 'border-line-light' : 'border-line', listClassName)}
      >
        {tabs.map((tab, index) => {
          const active = tab.id === value
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                'relative shrink-0 px-4 py-3.5 font-display text-[15px] font-bold uppercase tracking-[0.08em] transition-colors duration-200',
                active ? (light ? 'text-dark' : 'text-white') : light ? 'text-graphite hover:text-dark' : 'text-muted hover:text-white',
              )}
            >
              {tab.label}
              {tab.count !== undefined && <span className="ml-2 text-xs font-semibold opacity-60">{tab.count}</span>}
              {active && (
                <motion.span
                  layoutId={`${baseId}-indicator`}
                  className={cn('absolute inset-x-0 -bottom-px h-[3px]', light ? 'bg-dark' : 'bg-lime')}
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          )
        })}
      </div>
      {children !== undefined && (
        <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${value}`} tabIndex={0} className="outline-none">
          {children}
        </div>
      )}
    </div>
  )
}
