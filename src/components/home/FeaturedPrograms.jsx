import SectionHeading from '../common/SectionHeading.jsx'
import ArrowLink from '../common/ArrowLink.jsx'
import ProgramCard from '../cards/ProgramCard.jsx'
import { Stagger, StaggerItem } from '../animations/Reveal.jsx'
import { programs } from '../../data/programs.js'
import { cn } from '../../utils/helpers.js'

// Bento rhythm on desktop: 7/5, 5/7, 6/6 columns
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6']

/** Section D — featured programs (filter() + map() over the program data) */
export default function FeaturedPrograms() {
  const featured = programs.filter((p) => p.featured).slice(0, 6)

  return (
    <section className="bg-ink py-24 lg:py-36" aria-label="Featured programs">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Programs"
          title={['Programs built', 'for results.']}
          description="Six signature programs, each coached, periodised and measured. Choose your discipline — we bring the structure."
        >
          <ArrowLink to="/programs">View all programs</ArrowLink>
        </SectionHeading>

        <Stagger className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-12" stagger={0.08}>
          {featured.map((program, i) => (
            <StaggerItem key={program.id} className={cn('h-[440px] sm:h-[480px] lg:h-[540px]', SPANS[i])}>
              <ProgramCard program={program} index={i} variant="overlay" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
