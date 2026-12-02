import { Link, useParams } from 'react-router-dom'
import { Award, CalendarCheck } from 'lucide-react'
import SmartImage from '../components/common/SmartImage.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SocialLinks from '../components/common/SocialLinks.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import TrainerCard from '../components/cards/TrainerCard.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { Breadcrumbs } from '../components/sections/PageHeader.jsx'
import { Reveal, SplitHeadline } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getTrainerById, trainers } from '../data/trainers.js'
import { programs } from '../data/programs.js'
import { WEEKDAYS, cn } from '../utils/helpers.js'

/** TrainerDetails — DYNAMIC ROUTE /trainers/:id */
export default function TrainerDetails() {
  const { id } = useParams()
  const trainer = getTrainerById(id)
  useDocumentTitle(trainer ? trainer.name : 'Trainer not found')

  if (!trainer) {
    return (
      <div className="container-x pb-24 pt-40">
        <EmptyState title="Coach not found" description="This trainer profile does not exist.">
          <PrimaryButton to="/trainers">See all trainers</PrimaryButton>
        </EmptyState>
      </div>
    )
  }

  const coachedPrograms = programs.filter((p) => p.trainerId === trainer.id)
  const others = trainers.filter((t) => t.id !== trainer.id).slice(0, 4)
  const totalSlots = Object.values(trainer.availability).flat().length

  return (
    <>
      <section className="bg-ink pt-[72px]">
        <div className="container-x grid gap-12 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal y={40} className="relative aspect-[3/4] overflow-hidden bg-surface">
                <SmartImage id={trainer.image} alt={`Portrait of ${trainer.name}`} priority aspect={3 / 4} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full" />
                <span className="absolute bottom-0 left-0 bg-lime px-4 py-3 font-display text-2xl font-extrabold uppercase text-ink">{trainer.role}</span>
              </Reveal>
              <SocialLinks networks={Object.keys(trainer.socials)} label={trainer.name} className="mt-4" />
            </div>
          </div>

          {/* Profile */}
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ to: '/trainers', label: 'Trainers' }, { label: trainer.name }]} className="mb-10" />
            <p className="eyebrow mb-5 text-lime">{trainer.specialties.join(' · ')}</p>
            <SplitHeadline as="h1" animateOnMount lines={trainer.name.split(' ')} className="font-display-tight text-display-xl font-extrabold text-white" />
            <Reveal delay={0.2}>
              <p className="mt-8 border-l-2 border-lime pl-5 font-display text-2xl font-semibold uppercase leading-tight text-white/90">“{trainer.quote}”</p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-3 border-y border-line">
              {[
                { label: 'Years experience', value: trainer.experience },
                { label: 'Clients coached', value: `${trainer.clients}+` },
                { label: 'Weekly slots', value: totalSlots },
              ].map((stat, i) => (
                <div key={stat.label} className={cn('flex flex-col-reverse py-6', i > 0 && 'border-l border-line pl-4 sm:pl-6')}>
                  <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
                  <dd className="font-display text-4xl font-extrabold text-white sm:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <Reveal className="mt-14">
              <h2 className="eyebrow mb-4 text-muted">Biography</h2>
              <p className="text-lg leading-relaxed text-white/85">{trainer.bio}</p>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="eyebrow mb-4 text-muted">Certifications</h2>
              <ul className="space-y-3">
                {trainer.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3 text-[15px] text-white">
                    <Award className="mt-0.5 h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
                    {cert}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="eyebrow mb-4 text-muted">Specializations</h2>
              <ul className="flex flex-wrap gap-2">
                {trainer.specialties.map((s) => (
                  <li key={s} className="bg-surface px-4 py-2 font-display text-lg font-bold uppercase text-white">
                    {s}
                  </li>
                ))}
                {coachedPrograms.map((p) => (
                  <li key={p.id}>
                    <Link to={`/programs/${p.id}`} className="block border border-line px-4 py-2 font-display text-lg font-bold uppercase text-muted transition-colors hover:border-lime hover:text-white">
                      {p.title} program
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Weekly availability */}
            <Reveal className="mt-14">
              <div className="mb-5 flex items-end justify-between gap-4">
                <h2 className="eyebrow text-muted">Weekly availability</h2>
                <p className="text-xs text-muted">Select a slot to book</p>
              </div>
              <div className="grid grid-cols-2 gap-px bg-line min-[480px]:grid-cols-4 md:grid-cols-7">
                {WEEKDAYS.map((day) => {
                  const slots = trainer.availability[day] ?? []
                  return (
                    <div key={day} className="flex min-h-[150px] flex-col bg-coal p-3">
                      <p className="mb-3 font-display text-lg font-bold uppercase text-white">{day}</p>
                      {slots.length === 0 ? (
                        <p className="text-xs text-muted">Unavailable</p>
                      ) : (
                        <ul className="flex flex-col gap-1.5">
                          {slots.map((time) => (
                            <li key={time}>
                              <Link
                                to={`/booking?trainer=${trainer.id}&day=${day}&time=${time}`}
                                className="block border border-line py-1.5 text-center text-sm font-semibold tabular-nums text-white transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                                aria-label={`Book ${trainer.name} on ${day} at ${time}`}
                              >
                                {time}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                })}
              </div>
            </Reveal>

            <div className="mt-12">
              <PrimaryButton to={`/booking?trainer=${trainer.id}`} size="lg" icon={CalendarCheck}>
                Book a session with {trainer.name.split(' ')[0]}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      <section className="on-light border-t border-line bg-bone py-20 lg:py-28" aria-label="Other coaches">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow="The team" title="Other coaches" size="md" className="mb-12" />
          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((t) => (
              <TrainerCard key={t.id} trainer={t} tone="light" />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
