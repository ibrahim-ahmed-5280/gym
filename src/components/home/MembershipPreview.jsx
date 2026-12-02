import { useState } from 'react'
import SectionHeading from '../common/SectionHeading.jsx'
import PricingPlans from '../sections/PricingPlans.jsx'

/** Section H — membership plans with monthly / yearly toggle */
export default function MembershipPreview() {
  const [billing, setBilling] = useState('monthly')

  return (
    <section className="bg-ink py-24 lg:py-36" aria-label="Membership plans">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Membership"
          title={['Choose your', 'commitment.']}
          description="Transparent pricing, no joining fee, and the freedom to freeze when life gets in the way."
          className="mb-14"
        />
        <PricingPlans
          billing={billing}
          onBillingChange={setBilling}
          linkFor={(planId) => `/membership?plan=${planId}&billing=${billing}`}
        />
      </div>
    </section>
  )
}
