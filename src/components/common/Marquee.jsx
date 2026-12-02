import { cn } from '../../utils/helpers.js'

/**
 * Marquee — an endlessly scrolling text strip (pure CSS animation).
 * The list is rendered twice so the loop is seamless; the duplicate is
 * hidden from screen readers. Pauses on hover and stops for reduced motion.
 */
export default function Marquee({ items, className, itemClassName, separatorClassName = 'bg-lime' }) {
  const list = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className={cn('flex items-center whitespace-nowrap', itemClassName)}>
          <span>{item}</span>
          <span className={cn('mx-8 inline-block h-2.5 w-2.5 rotate-45 sm:mx-12', separatorClassName)} aria-hidden="true" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className={cn('group flex overflow-hidden', className)}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {list(false)}
        {list(true)}
      </div>
    </div>
  )
}
