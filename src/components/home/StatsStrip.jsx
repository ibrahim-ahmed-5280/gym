import Marquee from '../common/Marquee.jsx'
import StatCard from '../cards/StatCard.jsx'
import DemoBadge from '../common/DemoBadge.jsx'
import { Stagger, StaggerItem } from '../animations/Reveal.jsx'

// Illustrative demo statistics (not verified business data)
const STATS = [
  { value: 2500, suffix: '+', label: 'Active members', detail: 'Training with us every week.' },
  { value: 25, suffix: '+', label: 'Expert trainers', detail: 'Certified coaches across 7 disciplines.' },
  { value: 40, suffix: '+', label: 'Fitness programs', detail: 'From first session to meet day.' },
  { value: 10, suffix: '+', label: 'Years of excellence', detail: 'Building stronger people since 2015.' },
]

const DISCIPLINES = ['Strength', 'Bodybuilding', 'HIIT', 'Boxing', 'Functional', 'Mobility', 'Conditioning', 'Coaching']

/** Section B — ticker + animated statistics strip */
export default function StatsStrip() {
  return (
    <section aria-label="IRONCORE in numbers" className="bg-coal">
      <Marquee
        items={DISCIPLINES}
        className="border-y border-line bg-ink py-5"
        itemClassName="font-display text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl"
      />
      <div className="container-x py-20 lg:py-24">
        <Stagger className="grid grid-cols-1 gap-y-12 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <StaggerItem key={stat.label} className={i > 0 ? 'lg:border-l lg:border-line lg:pl-10' : ''}>
              <StatCard {...stat} />
            </StaggerItem>
          ))}
        </Stagger>
        <DemoBadge className="mt-12">Illustrative demo statistics</DemoBadge>
      </div>
    </section>
  )
}
