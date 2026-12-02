import ButtonBase from './ButtonBase.jsx'
import { BUTTON_SIZES as SIZES } from './buttonSizes.js'
import { cn } from '../../utils/helpers.js'

/**
 * PrimaryButton — the solid electric-lime call to action.
 *
 * Props (demonstrating different prop types):
 *   children   (node)     button label
 *   to / href  (string)   turns the button into a link
 *   onClick    (function) click handler
 *   size       (string)   'sm' | 'md' | 'lg'
 *   arrow      (boolean)  show the animated arrow
 *   fullWidth  (boolean)  stretch to the container width
 *   icon       (component) optional leading Lucide icon
 */
export default function PrimaryButton({ size = 'md', arrow = true, fullWidth = false, className, ...props }) {
  return (
    <ButtonBase
      arrow={arrow}
      className={cn('bg-lime text-ink hover:bg-lime-hover', SIZES[size], fullWidth && 'w-full', className)}
      {...props}
    />
  )
}
