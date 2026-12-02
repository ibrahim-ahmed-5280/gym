import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { CalendarX2, CheckCircle2, Clock, X } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import Stepper from '../components/common/Stepper.jsx'
import SmartImage from '../components/common/SmartImage.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import ConfirmationDialog from '../components/common/ConfirmationDialog.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useAuth, useFitness } from '../hooks/useAuth.js'
import { getTrainerById, trainers } from '../data/trainers.js'
import { getProgramById, programs } from '../data/programs.js'
import { WEEKDAYS, cn, formatDate, toISODate } from '../utils/helpers.js'
import { validateBookingContact } from '../utils/validators.js'

const STEPS = ['Coach', 'Program', 'Date & time', 'Details', 'Review']

/** Weekday key ('Mon'…'Sun') for an ISO date */
function weekdayOf(iso) {
  if (!iso) return null
  const day = new Date(`${iso}T00:00:00`).getDay()
  return WEEKDAYS[(day + 6) % 7]
}

/** Next calendar date (from tomorrow) that falls on the given weekday */
function nextDateFor(weekday) {
  const target = WEEKDAYS.indexOf(weekday)
  if (target < 0) return ''
  const date = new Date()
  date.setDate(date.getDate() + 1)
  while ((date.getDay() + 6) % 7 !== target) date.setDate(date.getDate() + 1)
  return toISODate(date)
}

/** A selectable card used as a styled radio button */
function OptionCard({ name, value, checked, onChange, children }) {
  return (
    <label
      className={cn(
        'group relative flex cursor-pointer items-center gap-4 border p-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime',
        checked ? 'border-lime bg-ink' : 'border-line hover:border-white/40',
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
      <span className={cn('ml-auto h-4 w-4 shrink-0 border', checked ? 'border-lime bg-lime' : 'border-white/40')} aria-hidden="true" />
    </label>
  )
}

export default function Booking() {
  useDocumentTitle('Book a Session')
  const [searchParams] = useSearchParams()
  const { user } = useAuth()
  const { bookings, addBooking, cancelBooking } = useFitness()

  // Pre-fill from links like /booking?trainer=marcus-reid&day=Mon&time=07:00
  const presetTrainer = getTrainerById(searchParams.get('trainer'))
  const presetDay = searchParams.get('day')
  const [step, setStep] = useState(presetTrainer ? 1 : 0)
  const [form, setForm] = useState({
    trainerId: presetTrainer?.id ?? '',
    programId: getProgramById(searchParams.get('program'))?.id ?? 'general',
    date: presetDay ? nextDateFor(presetDay) : '',
    time: searchParams.get('time') ?? '',
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState(null)
  const [toCancel, setToCancel] = useState(null)

  const trainer = getTrainerById(form.trainerId)
  const program = getProgramById(form.programId)
  const weekday = weekdayOf(form.date)
  const slots = trainer && weekday ? trainer.availability[weekday] ?? [] : []
  const availableDays = trainer ? WEEKDAYS.filter((d) => trainer.availability[d]?.length) : []

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  function handleChange(event) {
    const { name, value } = event.target
    update({ [name]: value })
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validateStep() {
    let found = {}
    if (step === 0 && !form.trainerId) found.trainerId = 'Choose a coach to continue.'
    if (step === 2) {
      if (!form.date) found.date = 'Choose a date.'
      else if (form.date < toISODate()) found.date = 'Date cannot be in the past.'
      else if (!form.time || !slots.includes(form.time)) found.time = 'Choose an available time slot.'
    }
    if (step === 3) found = validateBookingContact(form)
    setErrors(found)
    return Object.keys(found).length === 0
  }

  function next() {
    if (validateStep()) setStep((s) => s + 1)
  }

  function confirm() {
    const record = addBooking({
      trainerId: trainer.id,
      trainerName: trainer.name,
      programId: form.programId,
      programTitle: program?.title ?? 'General coaching',
      date: form.date,
      time: form.time,
      name: form.name,
      email: form.email,
      phone: form.phone,
      notes: form.notes,
    })
    setConfirmed(record)
    toast.success('Session booked (demo).')
  }

  function startOver() {
    setConfirmed(null)
    setStep(0)
    update({ trainerId: '', programId: 'general', date: '', time: '', notes: '' })
  }

  function handleCancel() {
    cancelBooking(toCancel.id)
    toast('Booking cancelled.', { icon: '✕' })
    setToCancel(null)
  }

  const upcoming = bookings.filter((b) => b.status === 'confirmed')

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Book a session' }]}
        eyebrow="Coaching sessions"
        title={['Book your', 'session.']}
        description="Pick a coach, choose a program focus, select an available slot and you are in. Your first intro session is on us."
        aside={<DemoBadge>Demo booking · stored in this browser only</DemoBadge>}
      />

      <section className="bg-ink py-14 lg:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          {/* Booking flow */}
          <div className="border border-line bg-coal lg:col-span-8">
            {confirmed ? (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="p-8 sm:p-12" role="status">
                <CheckCircle2 className="h-12 w-12 text-lime" aria-hidden="true" />
                <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-none text-white">You are booked in.</h2>
                <p className="mt-4 max-w-lg text-muted">
                  {confirmed.trainerName} · {formatDate(confirmed.date, { weekday: 'long', month: 'long', day: 'numeric' })} at {confirmed.time}. This demo booking appears in your
                  history below and on your dashboard. No confirmation email is sent.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryButton onClick={startOver}>Book another session</PrimaryButton>
                  <SecondaryButton to="/dashboard/sessions">View in dashboard</SecondaryButton>
                </div>
              </motion.div>
            ) : (
              <>
                <Stepper steps={STEPS} current={step} onStepClick={setStep} />
                <div className="p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                      {step === 0 && (
                        <fieldset>
                          <legend className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Choose your coach</legend>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {trainers.map((t) => (
                              <OptionCard key={t.id} name="trainer" value={t.id} checked={form.trainerId === t.id} onChange={() => update({ trainerId: t.id, time: '' })}>
                                <span className="h-14 w-14 shrink-0 overflow-hidden bg-surface">
                                  <SmartImage id={t.image} alt="" aspect={1} sizes="56px" widths={[112]} className="h-full w-full" />
                                </span>
                                <span>
                                  <span className="block font-display text-xl font-extrabold uppercase text-white">{t.name}</span>
                                  <span className="block text-xs text-muted">{t.role}</span>
                                </span>
                              </OptionCard>
                            ))}
                          </div>
                          {errors.trainerId && <p role="alert" className="mt-4 text-sm font-medium text-error">{errors.trainerId}</p>}
                        </fieldset>
                      )}

                      {step === 1 && (
                        <fieldset>
                          <legend className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Session focus</legend>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {[{ id: 'general', title: 'General coaching', meta: 'Any goal · all levels' }, ...programs.map((p) => ({ ...p, meta: `${p.difficulty} · ${p.weeks} weeks` }))].map((p) => (
                              <OptionCard key={p.id} name="program" value={p.id} checked={form.programId === p.id} onChange={() => update({ programId: p.id })}>
                                <span>
                                  <span className="block font-display text-xl font-extrabold uppercase text-white">{p.title}</span>
                                  <span className="block text-xs uppercase tracking-[0.12em] text-muted">{p.meta}</span>
                                </span>
                              </OptionCard>
                            ))}
                          </div>
                        </fieldset>
                      )}

                      {step === 2 && (
                        <fieldset>
                          <legend className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Date &amp; time</legend>
                          <FormInput label="Date" name="date" type="date" min={toISODate()} value={form.date} onChange={(e) => { handleChange(e); update({ time: '' }) }} error={errors.date} className="max-w-xs" />
                          <p className="mt-3 text-xs text-muted">{trainer?.name} coaches on: {availableDays.join(', ')}</p>
                          <div className="mt-8">
                            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">Available slots {weekday && `· ${weekday}`}</p>
                            {!form.date ? (
                              <p className="text-sm text-muted">Select a date to see available times.</p>
                            ) : slots.length === 0 ? (
                              <p className="flex items-center gap-2 text-sm text-muted">
                                <CalendarX2 className="h-4 w-4" aria-hidden="true" /> {trainer?.name} is not available on {weekday}s. Try {availableDays.slice(0, 3).join(', ')}.
                              </p>
                            ) : (
                              <div role="radiogroup" aria-label="Time slots" className="flex flex-wrap gap-2">
                                {slots.map((time) => (
                                  <button
                                    key={time}
                                    type="button"
                                    role="radio"
                                    aria-checked={form.time === time}
                                    onClick={() => { update({ time }); setErrors({}) }}
                                    className={cn(
                                      'inline-flex h-11 items-center gap-2 border px-5 font-display text-lg font-bold tabular-nums transition-colors',
                                      form.time === time ? 'border-lime bg-lime text-ink' : 'border-line text-white hover:border-white/50',
                                    )}
                                  >
                                    <Clock className="h-4 w-4" aria-hidden="true" /> {time}
                                  </button>
                                ))}
                              </div>
                            )}
                            {errors.time && <p role="alert" className="mt-4 text-sm font-medium text-error">{errors.time}</p>}
                          </div>
                        </fieldset>
                      )}

                      {step === 3 && (
                        <fieldset className="grid gap-5 sm:grid-cols-2">
                          <legend className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Your details</legend>
                          <FormInput label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} required autoComplete="name" />
                          <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} required autoComplete="email" />
                          <FormInput label="Phone (optional)" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} autoComplete="tel" />
                          <FormInput label="Notes for your coach" name="notes" as="textarea" rows={3} value={form.notes} onChange={handleChange} className="sm:col-span-2" placeholder="Injuries, goals, experience…" />
                        </fieldset>
                      )}

                      {step === 4 && (
                        <div>
                          <h3 className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Review booking</h3>
                          <dl className="divide-y divide-line border-y border-line">
                            {[
                              ['Coach', trainer?.name],
                              ['Focus', program?.title ?? 'General coaching'],
                              ['Date', formatDate(form.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })],
                              ['Time', form.time],
                              ['Name', form.name],
                              ['Email', form.email],
                              ['Phone', form.phone || '—'],
                            ].map(([label, value]) => (
                              <div key={label} className="flex justify-between gap-6 py-3.5">
                                <dt className="text-sm text-muted">{label}</dt>
                                <dd className="text-right text-sm font-semibold text-white">{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-10 flex flex-col-reverse justify-between gap-3 border-t border-line pt-6 sm:flex-row">
                    {step > 0 ? <SecondaryButton onClick={() => setStep((s) => s - 1)}>Back</SecondaryButton> : <span />}
                    {step < STEPS.length - 1 ? <PrimaryButton onClick={next}>Continue</PrimaryButton> : <PrimaryButton onClick={confirm}>Confirm demo session</PrimaryButton>}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Live summary */}
          <aside className="lg:col-span-4">
            <div className="border border-line bg-coal p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-muted">Your session</p>
              {trainer ? (
                <div className="mt-5 flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden bg-surface">
                    <SmartImage id={trainer.image} alt={`Portrait of ${trainer.name}`} aspect={1} sizes="80px" widths={[160]} className="h-full w-full" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold uppercase leading-none text-white">{trainer.name}</p>
                    <p className="text-sm text-muted">{trainer.role}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-5 text-sm text-muted">No coach selected yet.</p>
              )}
              <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Focus</dt>
                  <dd className="text-right font-semibold text-white">{program?.title ?? 'General coaching'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Date</dt>
                  <dd className="text-right font-semibold text-white">{form.date ? formatDate(form.date) : '—'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Time</dt>
                  <dd className="text-right font-semibold text-white">{form.time || '—'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Duration</dt>
                  <dd className="text-right font-semibold text-white">60 min</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Booking history */}
      <section className="border-t border-line bg-coal py-16 lg:py-24" aria-labelledby="history-heading">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="history-heading" className="font-display-tight text-display-md font-extrabold text-white">
              Booking history
            </h2>
            <p className="text-sm text-muted">
              {upcoming.length} upcoming · {bookings.length} total
            </p>
          </div>
          {bookings.length === 0 ? (
            <EmptyState icon={CalendarX2} title="No bookings yet" description="Your confirmed sessions will appear here." />
          ) : (
            <ul className="border-t border-line">
              <AnimatePresence initial={false}>
                {bookings.map((b) => (
                  <motion.li key={b.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4 border-b border-line py-5 sm:grid-cols-[150px_1fr_auto] sm:items-center">
                    <div>
                      <p className="font-display text-2xl font-extrabold uppercase text-white">{formatDate(b.date, { month: 'short', day: 'numeric' })}</p>
                      <p className="text-sm text-muted">{b.time}</p>
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold uppercase text-white">{b.trainerName}</p>
                      <p className="text-sm text-muted">{b.programTitle}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn('px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', b.status === 'confirmed' ? 'bg-lime text-ink' : 'bg-surface text-muted line-through')}>
                        {b.status}
                      </span>
                      {b.status === 'confirmed' && (
                        <button type="button" onClick={() => setToCancel(b)} className="inline-flex h-9 items-center gap-1.5 border border-line px-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-error hover:text-error">
                          <X className="h-3.5 w-3.5" aria-hidden="true" /> Cancel
                        </button>
                      )}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </section>

      <ConfirmationDialog
        open={Boolean(toCancel)}
        title="Cancel this session?"
        message={toCancel ? `Your session with ${toCancel.trainerName} on ${formatDate(toCancel.date)} at ${toCancel.time} will be cancelled.` : ''}
        confirmLabel="Cancel session"
        cancelLabel="Keep it"
        danger
        onConfirm={handleCancel}
        onCancel={() => setToCancel(null)}
      />
    </>
  )
}
