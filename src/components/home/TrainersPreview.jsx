import SectionHeading from '../common/SectionHeading.jsx'
import ArrowLink from '../common/ArrowLink.jsx'
import TrainerCard from '../cards/TrainerCard.jsx'
import { Stagger, StaggerItem } from '../animations/Reveal.jsx'
import { trainers } from '../../data/trainers.js'

/** Section G — elite trainers (light section) */
export default function TrainersPreview() {
  return (
    <section className="on-light bg-bone py-24 lg:py-36" aria-label="Elite trainers">
      <div className="container-x">
        <SectionHeading
          tone="light"
          index="06"
          eyebrow="Elite trainers"
          title={['Coached by', 'the best.']}
          description="Former athletes, certified specialists and lifelong students of the craft."
        >
          <ArrowLink to="/trainers" tone="light">
            Meet the team
          </ArrowLink>
        </SectionHeading>

        <Stagger className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.slice(0, 4).map((trainer) => (
            <StaggerItem key={trainer.id}>
              <TrainerCard trainer={trainer} tone="light" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
