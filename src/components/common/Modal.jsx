import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEscapeKey, useLockBodyScroll } from '../../hooks/useUI.js'
import { cn } from '../../utils/helpers.js'

/**
 * Modal — accessible dialog rendered in a portal.
 *  - role="dialog" + aria-modal + aria-labelledby
 *  - Escape closes, clicking the backdrop closes
 *  - focus moves into the dialog, Tab is trapped inside,
 *    and focus returns to the trigger when it closes
 *  - page scrolling is locked while open
 *
 * Usage: <Modal open={isOpen} onClose={() => setOpen(false)} title="...">...</Modal>
 */
const SIZE = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export default function Modal({ open, onClose, title, eyebrow, children, size = 'md', className, hideTitle = false }) {
  const titleId = useId()
  const panelRef = useRef(null)
  const previouslyFocused = useRef(null)

  useLockBodyScroll(open)
  useEscapeKey(onClose, open)

  // Move focus in on open, restore it on close
  useEffect(() => {
    if (!open) return undefined
    previouslyFocused.current = document.activeElement
    const timer = setTimeout(() => {
      const first = panelRef.current?.querySelector(FOCUSABLE)
      ;(first ?? panelRef.current)?.focus()
    }, 30)
    return () => {
      clearTimeout(timer)
      previouslyFocused.current?.focus?.()
    }
  }, [open])

  // Simple focus trap
  function handleKeyDown(event) {
    if (event.key !== 'Tab' || !panelRef.current) return
    const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)]
    if (nodes.length === 0) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-ink/85" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, y: 24, transition: { duration: 0.18 } }}
            className={cn(
              'thin-scrollbar relative z-10 max-h-[92svh] w-full overflow-y-auto border border-line bg-coal text-white outline-none',
              SIZE[size],
              className,
            )}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-coal px-5 py-4 sm:px-7">
              <div>
                {eyebrow && <p className="eyebrow mb-1 text-lime">{eyebrow}</p>}
                <h2 id={titleId} className={cn('font-display text-2xl font-bold uppercase leading-tight tracking-wide sm:text-3xl', hideTitle && 'sr-only')}>
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center text-muted transition-colors hover:bg-surface hover:text-white"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-5 py-6 sm:px-7">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
