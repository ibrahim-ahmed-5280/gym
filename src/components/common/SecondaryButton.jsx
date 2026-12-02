import ButtonBase from './ButtonBase.jsx'
import { BUTTON_SIZES as SIZES } from './buttonSizes.js'
import { cn } from '../../utils/helpers.js'

/**
 * SecondaryButton — outlined button that fills on hover.
 * `tone` adapts it to the section background: 'dark' (default) or 'light'.
 */
const TONES = {
  dark: 'border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink',
  light: 'border border-dark/25 text-dark hover:border-dark hover:bg-dark hover:text-bone',
  solid: 'border border-ink bg-ink text-white hover:bg-surface',
}

export default function SecondaryButton({ size = 'md', tone = 'dark', arrow = false, fullWidth = false, className, ...props }) {
  return <ButtonBase arrow={arrow} className={cn(TONES[tone], SIZES[size], fullWidth && 'w-full', className)} {...props} />
}
