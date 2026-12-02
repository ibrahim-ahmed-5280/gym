import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'
import { CalendarCheck, Check, CheckCircle2, Clock, Dumbbell, Layers, Repeat } from 'lucide-react'
import SmartImage from '../components/common/SmartImage.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import ConfirmationDialog from '../components/common/ConfirmationDialog.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import ProgramCard, { DifficultyMeter } from '../components/cards/ProgramCard.jsx'
import { Breadcrumbs } from '../components/sections/PageHeader.jsx'
import { Reveal, SplitHeadline, Stagger, StaggerItem } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useFitness } from '../hooks/useAuth.js'
import { getProgramById, programs } from '../data/programs.js'
import { getTrainerById } from '../data/trainers.js'
import { pad } from '../utils/helpers.js'

/** Small heading used inside the details body */
function BlockTitle({ index, children }) {
  return (
    <h2 className="mb-8 flex items-baseline gap-4 font-display text-4xl font-extrabold uppercase text-white">
      <span className="font-display text-base font-bold text-lime">{index}</span>
      {children}
    </h2>
  )
}

/**
 * ProgramDetails — DYNAMIC ROUTE /programs/:id
 * useParams() reads `id` from the URL, and we look the program up in our data.
 */
export default function ProgramDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const program = getProgramById(id)
  const { isEnrolled, enroll, leaveProgram } = useFitness()
  const [confirmLeave, setConfirmLeave] = useState(false)
  useDocumentTitle(program ? program.title : 'Program not found')

  // Conditional rendering: unknown id -> friendly not-found state
  if (!program) {
    return (
      <div className="container-x pb-24 pt-40">
        <EmptyState title="Program not found" description={`We could not find a program called “${id}”. It may have been renamed or removed.`}>
          <PrimaryButton to="/programs">Browse programs</PrimaryButton>
        </EmptyState>
      </div>
    )
  }

  const trainer = getTrainerById(program.trainerId)
  const enrolled = isEnrolled(program.id)
  const related = [
    ...programs.filter((p) => p.id !== program.id && p.category === program.category),
    ...programs.filter((p) => p.id !== program.id && p.category !== program.category),
  ].slice(0, 3)

  function handleEnroll() {
    enroll(program)
    toast.success(`Enrolled in ${program.title} (demo). Track it on your dashboard.`)
  }

  function handleLeave() {
    leaveProgram(program.id)
    setConfirmLeave(false)
    toast('You left the program.', { icon: '↩' })
  }

  const facts = [
    { icon: Layers, label: 'Duration', value: `${program.weeks} weeks` },
    { icon: Repeat, label: 'Frequency', value: `${program.sessionsPerWeek}× per week` },
    { icon: Clock, label: 'Session', value: `${program.sessionLength} min` },
    { icon: Dumbbell, label: 'Level', value: <DifficultyMeter level={program.difficulty} /> },
  ]

  return (
    <>
      {/* Banner */}
      <section className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden bg-ink pt-[72px]">
        <motion.div className="absolute inset-0 -z-10" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}>
          <SmartImage id={program.image} alt={`${program.title} training session`} priority sizes="100vw" widths={[640, 1024, 1600, 1920]} className="h-full w-full" />
          <div className="absolute inset-0 bg-ink/60" />
        </motion.div>
        <div className="container-x pb-10 pt-16">
          <Breadcrumbs items={[{ to: '/programs', label: 'Programs' }, { label: program.title }]} className="mb-10" />
          <p className="eyebrow mb-5 flex items-center gap-3 text-lime">
            <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" /> {program.category}
          </p>
          <SplitHeadline as="h1" animateOnMount delay={0.15} lines={[program.title]} className="font-display-tight text-display-xl max-w-5xl font-extrabold text-white" />
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{program.description}</p>
          </Reveal>
        </div>
        <div className="border-t border-white/15 bg-ink/80">
          <dl className="container-x grid grid-cols-2 md:grid-cols-4">
            {facts.map((fact, i) => (
              <div key={fact.label} className={`flex flex-col-reverse gap-2 py-6 ${i > 0 ? 'md:border-l md:border-white/15 md:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-white/15 pl-6 md:pl-8' : ''}`}>
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  <fact.icon className="h-3.5 w-3.5" aria-hidden="true" /> {fact.label}
                </dt>
                <dd className="font-display text-2xl font-bold uppercase text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Body */}
      <section className="bg-ink py-20 lg:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-20 lg:col-span-8">
            <Reveal>
              <BlockTitle index="01">Overview</BlockTitle>
              <p className="max-w-3xl text-lg leading-relaxed text-muted">{program.overview}</p>
            </Reveal>

            <div>
              <BlockTitle index="02">Benefits</BlockTitle>
              <Stagger className="grid gap-4 sm:grid-cols-2">
                {program.benefits.map((benefit) => (
                  <StaggerItem key={benefit} className="flex items-start gap-4 border border-line bg-coal p-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-lime text-ink">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <p className="pt-1 text-[15px] font-medium text-white">{benefit}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <div>
              <BlockTitle index="03">Workout structure</BlockTitle>
              <Stagger as="ol" className="grid gap-px bg-line md:grid-cols-3">
                {program.structure.map((phase, i) => (
                  <StaggerItem as="li" key={phase.phase} className="bg-ink p-6 md:p-7">
                    <p className="font-display text-5xl font-extrabold text-white/15">{pad(i + 1)}</p>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">{phase.weeks}</p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-white">{phase.phase}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{phase.focus}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <Reveal>
              <BlockTitle index="04">Training schedule</BlockTitle>
              <div className="overflow-hidden border border-line">
                <table className="w-full text-left">
                  <caption className="sr-only">Weekly training schedule for {program.title}</caption>
                  <thead className="bg-coal text-[11px] uppercase tracking-[0.16em] text-muted">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-semibold">Day</th>
                      <th scope="col" className="px-5 py-4 font-semibold">Session</th>
                    </tr>
                  </thead>
                  <tbody>
                    {program.schedule.map((row) => (
                      <tr key={row.day} className="border-t border-line">
                        <th scope="row" className="px-5 py-4 font-display text-lg font-bold uppercase text-white">{row.day}</th>
                        <td className="px-5 py-4 text-[15px] text-muted">{row.session}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal>
              <BlockTitle index="05">Required equipment</BlockTitle>
              <ul className="flex flex-wrap gap-2">
                {program.equipment.map((item) => (
                  <li key={item} className="border border-line px-4 py-2.5 text-sm font-medium text-white">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Sticky enrolment aside */}
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className={enrolled ? 'border border-lime bg-coal p-7' : 'border border-line bg-coal p-7'}>
                <p className="eyebrow text-muted">Enrollment</p>
                {enrolled ? (
                  <>
                    <p className="mt-4 flex items-center gap-3 font-display text-3xl font-extrabold uppercase text-white">
                      <CheckCircle2 className="h-7 w-7 text-lime" aria-hidden="true" /> You are enrolled
                    </p>
                    <p className="mt-2 text-sm text-muted">Your program is on your dashboard. Demo data is stored in this browser only.</p>
                    <div className="mt-6 flex flex-col gap-3">
                      <PrimaryButton onClick={() => navigate('/dashboard')} fullWidth>
                        Go to dashboard
                      </PrimaryButton>
                      <SecondaryButton onClick={() => setConfirmLeave(true)} fullWidth>
                        Leave program
                      </SecondaryButton>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mt-4 font-display text-3xl font-extrabold uppercase leading-none text-white">Start this program</p>
                    <p className="mt-2 text-sm text-muted">Included with Pro and Elite memberships. Enrolling adds it to your training dashboard.</p>
                    <PrimaryButton onClick={handleEnroll} fullWidth className="mt-6">
                      Enroll now
                    </PrimaryButton>
                  </>
                )}
              </div>

              {trainer && (
                <div className="border border-line bg-coal p-5">
                  <p className="eyebrow mb-4 text-muted">Head coach</p>
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden bg-surface">
                      <SmartImage id={trainer.image} alt={`Portrait of ${trainer.name}`} aspect={1} sizes="64px" widths={[128]} className="h-full w-full" />
                    </div>
                    <div>
                      <Link to={`/trainers/${trainer.id}`} className="font-display text-2xl font-extrabold uppercase text-white hover:text-lime">
                        {trainer.name}
                      </Link>
                      <p className="text-sm text-muted">{trainer.role}</p>
                    </div>
                  </div>
                  <SecondaryButton to={`/booking?trainer=${trainer.id}&program=${program.id}`} size="sm" icon={CalendarCheck} fullWidth className="mt-5">
                    Book a session
                  </SecondaryButton>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line bg-coal py-20 lg:py-28" aria-label="Related programs">
        <div className="container-x">
          <SectionHeading eyebrow="Keep exploring" title="Related programs" size="md" className="mb-12" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProgramCard key={p.id} program={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ConfirmationDialog
        open={confirmLeave}
        title="Leave this program?"
        message={`Your enrollment in ${program.title} will be removed from your dashboard. You can re-enroll at any time.`}
        confirmLabel="Leave program"
        danger
        onConfirm={handleLeave}
        onCancel={() => setConfirmLeave(false)}
      />
    </>
  )
}
