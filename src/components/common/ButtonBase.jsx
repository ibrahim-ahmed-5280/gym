import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/**
 * ButtonBase — shared behaviour for PrimaryButton and SecondaryButton.
 * One component, three possible elements (polymorphism through props):
 *   to="/path"   -> React Router <Link> (no page refresh)
 *   href="..."   -> external <a>
 *   otherwise    -> <button>
 */

/** Arrow that slides out to the right while a new one slides in */
export function SlidingArrow() {
  return (
    <span className="relative inline-flex h-[1.1em] w-[1.1em] shrink-0 overflow-hidden" aria-hidden="true">
      <ArrowRight className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out group-hover/btn:translate-x-full group-focus-visible/btn:translate-x-full" strokeWidth={2.25} />
      <ArrowRight className="absolute inset-0 h-full w-full -translate-x-full transition-transform duration-300 ease-out group-hover/btn:translate-x-0 group-focus-visible/btn:translate-x-0" strokeWidth={2.25} />
    </span>
  )
}

export default function ButtonBase({ to, href, type = 'button', children, className, arrow, icon: Icon, disabled, ...rest }) {
  const classes = cn(
    'group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap font-display font-bold uppercase tracking-[0.06em]',
    'transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.97]',
    disabled && 'pointer-events-none opacity-50',
    className,
  )

  const content = (
    <>
      {Icon && <Icon className="h-[1.1em] w-[1.1em] shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {arrow && <SlidingArrow />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} aria-disabled={disabled || undefined} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer noopener" {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {content}
    </button>
  )
}
