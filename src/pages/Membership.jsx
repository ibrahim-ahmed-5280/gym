import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { Check, CheckCircle2, Minus } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import PricingPlans from '../components/sections/PricingPlans.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import Accordion from '../components/common/Accordion.jsx'
import Stepper from '../components/common/Stepper.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import FormInput, { Checkbox } from '../components/forms/FormInput.jsx'
import SegmentedControl from '../components/forms/SegmentedControl.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useAuth, useFitness } from '../hooks/useAuth.js'
import { comparisonRows, membershipFaqs, planPrice, plans } from '../data/content.js'
import { cn, formatDate, formatPrice, toISODate } from '../utils/helpers.js'
import { isEmail } from '../utils/validators.js'

const STEPS = ['Plan', 'Details', 'Confirm']
const GOALS = ['Build strength', 'Lose fat', 'Build muscle', 'Improve fitness', 'Learn to box', 'Move better']

/** Comparison cell: booleans become icons + screen-reader text */
function CellValue({ value }) {
  if (value === true)
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center bg-lime text-ink">
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    )
  if (value === false)
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-white/30">
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    )
  return <span className="text-sm font-medium text-white">{value}</span>
}

export default function Membership() {
  useDocumentTitle('Membership')
  const [searchParams] = useSearchParams()
  const { user } = useAuth()
  const { membership, selectMembership } = useFitness()
  const joinRef = useRef(null)

  // Initial state can come from the URL (?plan=pro&billing=yearly), e.g. from the homepage
  const initialPlan = plans.some((p) => p.id === searchParams.get('plan')) ? searchParams.get('plan') : 'pro'
  const [billing, setBilling] = useState(searchParams.get('billing') === 'yearly' ? 'yearly' : 'monthly')
  const [selectedPlan, setSelectedPlan] = useState(initialPlan)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: user?.name ?? '', email: user?.email ?? '', startDate: toISODate(), goal: GOALS[0], terms: false })
  const [errors, setErrors] = useState({})
  const [completed, setCompleted] = useState(false)

  const plan = plans.find((p) => p.id === selectedPlan)
  const price = planPrice(plan, billing)

  // Side effect: when arriving with ?plan=…, scroll to the registration flow
  useEffect(() => {
    if (!searchParams.get('plan')) return undefined
    const timer = setTimeout(() => joinRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 600)
    return () => clearTimeout(timer)
  }, [searchParams])

  function choosePlan(planId) {
    setSelectedPlan(planId)
    setStep(0)
    setCompleted(false)
    joinRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validateDetails() {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!form.startDate) next.startDate = 'Choose a start date.'
    else if (form.startDate < toISODate()) next.startDate = 'Start date cannot be in the past.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function next() {
    if (step === 1 && !validateDetails()) return
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  function handleConfirm(event) {
    event.preventDefault()
    if (!form.terms) {
      setErrors({ terms: 'Please confirm you understand this is a demo.' })
      return
    }
    selectMembership({ planId: plan.id, planName: plan.name, billing, price, startDate: form.startDate, name: form.name, email: form.email, goal: form.goal })
    setCompleted(true)
    toast.success(`${plan.name} membership activated (demo).`)
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Membership' }]}
        eyebrow="Membership"
        title={['Invest in', 'yourself.']}
        description="Three plans. No joining fee. Freeze anytime. Choose the level of coaching that matches your ambition."
        aside={membership && <DemoBadge>Current plan: {membership.planName} ({membership.billing})</DemoBadge>}
      />

      {/* Plans */}
      <section className="bg-ink py-16 lg:py-24" aria-label="Membership plans">
        <div className="container-x">
          <PricingPlans billing={billing} onBillingChange={setBilling} onSelect={choosePlan} selectedPlan={selectedPlan} ctaLabel="Select plan" />
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t border-line bg-coal py-20 lg:py-28" aria-labelledby="compare-heading">
        <div className="container-x">
          <div id="compare-heading">
            <SectionHeading eyebrow="Compare" title="Plan comparison" size="md" className="mb-12" />
          </div>
          <div className="thin-scrollbar overflow-x-auto border border-line" tabIndex={0} role="region" aria-label="Plan comparison table (scrollable)">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="bg-ink">
                  <th scope="col" className="w-[40%] px-5 py-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={cn('px-5 py-5', p.recommended && 'bg-lime text-ink')}>
                      <span className="block font-display text-2xl font-extrabold uppercase">{p.name}</span>
                      <span className={cn('text-sm', p.recommended ? 'text-ink/70' : 'text-muted')}>{formatPrice(planPrice(p, billing))}/mo</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th scope="row" className="px-5 py-4 text-[15px] font-medium text-white">
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={plans[i].id} className={cn('px-5 py-4', plans[i].recommended && 'bg-lime/[0.06]')}>
                        <CellValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Registration flow */}
      <section ref={joinRef} id="join" className="scroll-mt-[72px] bg-ink py-20 lg:py-28" aria-labelledby="join-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div id="join-heading">
              <SectionHeading eyebrow="Join" title={['Start your', 'membership.']} size="md" />
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">Three quick steps. This is a demonstration flow — no payment details are requested and nothing leaves your browser.</p>
            <DemoBadge className="mt-6">Demo registration · no payment</DemoBadge>
          </div>

          <div className="border border-line bg-coal lg:col-span-8">
            {completed ? (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="p-8 sm:p-12" role="status">
                <CheckCircle2 className="h-12 w-12 text-lime" aria-hidden="true" />
                <h3 className="mt-6 font-display text-5xl font-extrabold uppercase leading-none text-white">Welcome to IRONCORE, {form.name.split(' ')[0]}.</h3>
                <p className="mt-4 max-w-lg text-muted">
                  Your demo {plan.name} membership ({billing}) starts on {formatDate(form.startDate)}. It is saved in this browser and shown on your dashboard.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryButton to={user ? '/dashboard' : '/register'}>{user ? 'Open dashboard' : 'Create your account'}</PrimaryButton>
                  <SecondaryButton to="/booking">Book your intro session</SecondaryButton>
                </div>
              </motion.div>
            ) : (
              <>
                <Stepper steps={STEPS} current={step} onStepClick={setStep} />
                <form onSubmit={handleConfirm} noValidate className="p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                      {step === 0 && (
                        <fieldset>
                          <legend className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Choose your plan</legend>
                          <div className="grid gap-3 sm:grid-cols-3">
                            {plans.map((p) => (
                              <label
                                key={p.id}
                                className={cn(
                                  'cursor-pointer border p-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime',
                                  selectedPlan === p.id ? 'border-lime bg-ink' : 'border-line hover:border-white/40',
                                )}
                              >
                                <input type="radio" name="plan" value={p.id} checked={selectedPlan === p.id} onChange={() => setSelectedPlan(p.id)} className="sr-only" />
                                <span className="flex items-center justify-between">
                                  <span className="font-display text-2xl font-extrabold uppercase text-white">{p.name}</span>
                                  <span className={cn('h-4 w-4 border', selectedPlan === p.id ? 'border-lime bg-lime' : 'border-white/40')} aria-hidden="true" />
                                </span>
                                <span className="mt-2 block font-display text-3xl font-bold text-white">
                                  {formatPrice(planPrice(p, billing))}
                                  <span className="text-sm font-medium text-muted"> /mo</span>
                                </span>
                              </label>
                            ))}
                          </div>
                          <div className="mt-6">
                            <SegmentedControl
                              label="Billing period"
                              value={billing}
                              onChange={setBilling}
                              options={[
                                { value: 'monthly', label: 'Monthly' },
                                { value: 'yearly', label: 'Yearly', badge: '-20%' },
                              ]}
                            />
                          </div>
                        </fieldset>
                      )}

                      {step === 1 && (
                        <fieldset className="grid gap-5 sm:grid-cols-2">
                          <legend className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Your details</legend>
                          <FormInput label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} required autoComplete="name" />
                          <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} required autoComplete="email" />
                          <FormInput label="Start date" name="startDate" type="date" min={toISODate()} value={form.startDate} onChange={handleChange} error={errors.startDate} required />
                          <FormInput label="Main goal" name="goal" as="select" value={form.goal} onChange={handleChange} options={GOALS} />
                        </fieldset>
                      )}

                      {step === 2 && (
                        <div>
                          <h3 className="mb-6 font-display text-3xl font-extrabold uppercase text-white">Review &amp; confirm</h3>
                          <dl className="divide-y divide-line border-y border-line">
                            {[
                              ['Plan', `${plan.name} — ${billing}`],
                              ['Price', `${formatPrice(price)} / month${billing === 'yearly' ? ` (${formatPrice(price * 12)} per year)` : ''}`],
                              ['Name', form.name],
                              ['Email', form.email],
                              ['Start date', formatDate(form.startDate)],
                              ['Goal', form.goal],
                            ].map(([label, value]) => (
                              <div key={label} className="flex justify-between gap-6 py-3.5">
                                <dt className="text-sm text-muted">{label}</dt>
                                <dd className="text-right text-sm font-semibold text-white">{value}</dd>
                              </div>
                            ))}
                          </dl>
                          <div className="mt-6">
                            <Checkbox name="terms" checked={form.terms} onChange={handleChange} error={errors.terms}>
                              I understand this is a demonstration. No payment is taken and no real membership is created.
                            </Checkbox>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-10 flex flex-col-reverse justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
                    {step > 0 ? (
                      <SecondaryButton onClick={() => setStep((s) => s - 1)}>Back</SecondaryButton>
                    ) : (
                      <span className="text-sm text-muted">
                        Selected: <strong className="text-white">{plan.name}</strong> · {formatPrice(price)}/mo
                      </span>
                    )}
                    {step < STEPS.length - 1 ? (
                      <PrimaryButton onClick={next}>Continue</PrimaryButton>
                    ) : (
                      <PrimaryButton type="submit">Confirm membership</PrimaryButton>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-coal py-20 lg:py-28" aria-label="Membership FAQ">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={['Questions,', 'answered.']} size="md" />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={membershipFaqs} />
          </div>
        </div>
      </section>
    </>
  )
}
