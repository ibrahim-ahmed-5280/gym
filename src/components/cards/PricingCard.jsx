import { AnimatePresence, motion } from 'motion/react'
import { Check, Minus } from 'lucide-react'
import PrimaryButton from '../common/PrimaryButton.jsx'
import SecondaryButton from '../common/SecondaryButton.jsx'
import { planPrice } from '../../data/content.js'
import { cn } from '../../utils/helpers.js'

/**
 * PricingCard — one membership plan.
 *
 * Props:
 *   plan      (object)   from data/content.js
 *   billing   (string)   'monthly' | 'yearly'  (lifted state from the parent toggle)
 *   selected  (boolean)  highlight when chosen in the registration flow
 *   onSelect  (function) optional — called with the plan id
 *   to        (string)   optional link instead of onSelect
 *
 * The recommended plan gets the signature solid-lime treatment.
 */
export default function PricingCard({ plan, billing, onSelect, to, selected = false, ctaLabel = 'Join now' }) {
  const featured = plan.recommended
  const price = planPrice(plan, billing)
  const yearlyTotal = price * 12

  return (
    <article
      className={cn(
        'relative flex h-full flex-col border p-7 transition-[transform,border-color] duration-300 sm:p-9',
        featured ? 'border-lime bg-lime text-ink lg:-translate-y-4' : 'border-line bg-coal text-white hover:border-white/40',
        selected && !featured && 'border-white',
        selected && 'ring-2 ring-white ring-offset-4 ring-offset-ink',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-4xl font-extrabold uppercase leading-none">{plan.name}</h3>
        {featured && <span className="bg-ink px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-lime">Recommended</span>}
        {selected && !featured && <span className="bg-white px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink">Selected</span>}
      </div>
      <p className={cn('mt-3 text-[15px]', featured ? 'text-ink/75' : 'text-muted')}>{plan.tagline}</p>

      <div className={cn('my-8 border-y py-7', featured ? 'border-ink/15' : 'border-line')}>
        <div className="flex items-end gap-2">
          <span className="mb-auto pt-2 font-display text-3xl font-bold leading-none">$</span>
          <span className="relative block h-[4.5rem] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={price}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="block font-display text-[4.5rem] font-extrabold leading-none tabular-nums"
              >
                {price}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className={cn('pb-2 text-sm font-medium', featured ? 'text-ink/70' : 'text-muted')}>/ month</span>
        </div>
        <p className={cn('mt-3 h-5 text-xs font-medium uppercase tracking-[0.12em]', featured ? 'text-ink/70' : 'text-muted')}>
          {billing === 'yearly' ? `Billed $${yearlyTotal} yearly — save 20%` : 'Billed monthly · cancel anytime'}
        </p>
      </div>

      <ul className="flex flex-1 flex-col gap-3.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-[15px]">
            <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center', featured ? 'bg-ink text-lime' : 'bg-surface text-lime')}>
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {feature}
          </li>
        ))}
        {plan.excluded.map((feature) => (
          <li key={feature} className={cn('flex items-start gap-3 text-[15px] line-through', featured ? 'text-ink/45' : 'text-white/35')}>
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
              <Minus className="h-3 w-3" aria-hidden="true" />
            </span>
            <span>
              {feature}
              <span className="sr-only"> (not included)</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-9">
        {featured ? (
          <SecondaryButton tone="solid" arrow fullWidth to={to} onClick={onSelect ? () => onSelect(plan.id) : undefined}>
            {ctaLabel}
          </SecondaryButton>
        ) : (
          <PrimaryButton fullWidth to={to} onClick={onSelect ? () => onSelect(plan.id) : undefined}>
            {ctaLabel}
          </PrimaryButton>
        )}
      </div>
    </article>
  )
}
