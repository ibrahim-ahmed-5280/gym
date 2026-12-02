import PricingCard from '../cards/PricingCard.jsx'
import SegmentedControl from '../forms/SegmentedControl.jsx'
import { Stagger, StaggerItem } from '../animations/Reveal.jsx'
import { plans } from '../../data/content.js'

const BILLING_OPTIONS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly', badge: '-20%' },
]

/**
 * PricingPlans — billing toggle + three PricingCards.
 * Used on BOTH the homepage and the Membership page (component reuse).
 *
 * "Lifting state up": the parent owns `billing` and passes it down together
 * with `onBillingChange`, so the parent can also use the value
 * (e.g. the Membership registration flow).
 *
 * Props:
 *   billing, onBillingChange   controlled toggle state
 *   onSelect                   function(planId) — optional
 *   linkFor                    function(planId) -> URL — optional
 *   selectedPlan               highlight the chosen plan
 */
export default function PricingPlans({ billing, onBillingChange, onSelect, linkFor, selectedPlan, ctaLabel }) {
  return (
    <div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SegmentedControl options={BILLING_OPTIONS} value={billing} onChange={onBillingChange} label="Billing period" />
        <p className="text-sm text-muted">Prices in USD · demo pricing · no payment is taken</p>
      </div>
      <Stagger className="mt-12 grid gap-4 lg:grid-cols-3 lg:items-stretch lg:pt-4">
        {plans.map((plan) => (
          <StaggerItem key={plan.id}>
            <PricingCard
              plan={plan}
              billing={billing}
              onSelect={onSelect}
              to={linkFor ? linkFor(plan.id) : undefined}
              selected={selectedPlan === plan.id}
              ctaLabel={ctaLabel}
            />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  )
}
