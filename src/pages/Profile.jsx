import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { CalendarCheck, Heart, LogOut } from 'lucide-react'
import FormInput, { Checkbox } from '../components/forms/FormInput.jsx'
import SegmentedControl from '../components/forms/SegmentedControl.jsx'
import Tabs from '../components/common/Tabs.jsx'
import GoalList from '../components/dashboard/GoalList.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ConfirmationDialog from '../components/common/ConfirmationDialog.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import { Breadcrumbs } from '../components/sections/PageHeader.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useAuth, useFitness } from '../hooks/useAuth.js'
import { cn, formatDate, formatPrice, initials } from '../utils/helpers.js'
import { isValid, validateProfile } from '../utils/validators.js'

const TABS = [
  { id: 'personal', label: 'Personal info' },
  { id: 'goals', label: 'Goals' },
  { id: 'saved', label: 'Saved workouts' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'membership', label: 'Membership' },
  { id: 'preferences', label: 'Preferences' },
]

/* ---------- Tab panels (small components keep the page readable) ---------- */

function PersonalInfo({ user, onSave }) {
  // Local draft state: edits are only committed on Save
  const [draft, setDraft] = useState({ name: user.name, email: user.email, phone: user.phone ?? '', fitnessLevel: user.fitnessLevel, goal: user.goal })
  const [errors, setErrors] = useState({})
  const dirty = Object.keys(draft).some((k) => draft[k] !== (user[k] ?? ''))

  function handleChange(e) {
    const { name, value } = e.target
    setDraft((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validateProfile(draft)
    setErrors(found)
    if (!isValid(found)) return
    onSave(draft)
    toast.success('Profile updated.')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <FormInput label="Full name" name="name" value={draft.name} onChange={handleChange} error={errors.name} required />
      <FormInput label="Email" name="email" type="email" value={draft.email} onChange={handleChange} error={errors.email} required />
      <FormInput label="Phone" name="phone" type="tel" value={draft.phone} onChange={handleChange} placeholder="Optional" />
      <FormInput as="select" label="Fitness level" name="fitnessLevel" value={draft.fitnessLevel} onChange={handleChange} options={['Beginner', 'Intermediate', 'Advanced']} />
      <FormInput
        as="select"
        label="Main goal"
        name="goal"
        value={draft.goal}
        onChange={handleChange}
        options={['Build strength', 'Build muscle', 'Lose fat', 'Improve conditioning', 'Move better']}
        className="sm:col-span-2"
      />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <PrimaryButton type="submit" disabled={!dirty}>
          Save changes
        </PrimaryButton>
        {dirty && <span className="text-xs text-muted">You have unsaved changes</span>}
      </div>
    </form>
  )
}

function SavedPanel() {
  const { favorites, toggleFavorite } = useFitness()
  if (favorites.length === 0) {
    return (
      <EmptyState icon={Heart} title="No saved workouts" description="Save exercises from the library to build your own routine.">
        <PrimaryButton to="/workouts">Browse the library</PrimaryButton>
      </EmptyState>
    )
  }
  return (
    <ul className="divide-y divide-line border-y border-line">
      {favorites.map((f) => (
        <li key={f.id} className="flex items-center justify-between gap-4 py-4">
          <div>
            <p className="font-display text-xl font-bold uppercase text-white">{f.name}</p>
            <p className="text-sm text-muted">
              {f.muscle} · {f.equipment} · {f.sets} × {f.reps}
            </p>
          </div>
          <button type="button" onClick={() => toggleFavorite(f)} className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted hover:text-error">
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}

function BookingsPanel() {
  const { bookings } = useFitness()
  if (bookings.length === 0) {
    return (
      <EmptyState icon={CalendarCheck} title="No bookings yet" description="Book a coaching session to see it here.">
        <PrimaryButton to="/booking">Book a session</PrimaryButton>
      </EmptyState>
    )
  }
  return (
    <ul className="divide-y divide-line border-y border-line">
      {bookings.map((b) => (
        <li key={b.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="font-display text-xl font-bold uppercase text-white">{b.trainerName}</p>
            <p className="text-sm text-muted">
              {formatDate(b.date)} · {b.time} · {b.programTitle}
            </p>
          </div>
          <span className={cn('px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', b.status === 'confirmed' ? 'bg-lime text-ink' : 'bg-surface text-muted')}>{b.status}</span>
        </li>
      ))}
      <li className="pt-6">
        <SecondaryButton to="/booking">Manage bookings</SecondaryButton>
      </li>
    </ul>
  )
}

function MembershipPanel() {
  const { membership } = useFitness()
  if (!membership) {
    return (
      <EmptyState title="No active plan" description="Choose a membership to unlock classes, coaching and more.">
        <PrimaryButton to="/membership">View plans</PrimaryButton>
      </EmptyState>
    )
  }
  return (
    <div className="border border-lime bg-ink p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-lime">Active plan</p>
          <p className="mt-2 font-display text-5xl font-extrabold uppercase leading-none text-white">{membership.planName}</p>
        </div>
        <DemoBadge>Demo · no payment taken</DemoBadge>
      </div>
      <dl className="mt-8 grid gap-6 sm:grid-cols-3">
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">Price</dt>
          <dd className="mt-1 font-display text-2xl font-bold text-white">
            {formatPrice(membership.price)} / {membership.billing === 'yearly' ? 'yr' : 'mo'}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">Start date</dt>
          <dd className="mt-1 font-display text-2xl font-bold text-white">{formatDate(membership.startDate)}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">Billing</dt>
          <dd className="mt-1 font-display text-2xl font-bold capitalize text-white">{membership.billing}</dd>
        </div>
      </dl>
      <SecondaryButton to="/membership" className="mt-8">
        Change plan
      </SecondaryButton>
    </div>
  )
}

function PreferencesPanel({ user, onSave }) {
  const prefs = user.preferences
  const save = (patch, message) => {
    onSave({ preferences: patch })
    toast.success(message)
  }
  return (
    <div className="grid max-w-xl gap-8">
      <div>
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">Measurement units</p>
        <SegmentedControl
          label="Measurement units"
          value={prefs.units}
          onChange={(units) => save({ units }, 'Units updated.')}
          options={[
            { value: 'metric', label: 'Metric (kg, cm)' },
            { value: 'imperial', label: 'Imperial (lb, in)' },
          ]}
        />
      </div>
      <Checkbox name="emailUpdates" checked={prefs.emailUpdates} onChange={(e) => save({ emailUpdates: e.target.checked }, 'Preference saved.')}>
        Email me training tips and club news (demo setting — no emails are sent)
      </Checkbox>
      <Checkbox name="reminders" checked={prefs.reminders} onChange={(e) => save({ reminders: e.target.checked }, 'Preference saved.')}>
        Show session reminders on my dashboard
      </Checkbox>
    </div>
  )
}

/**
 * Profile — a protected page. Tabs are driven by the ?tab= search param so
 * links like /profile?tab=bookings open the right panel.
 */
export default function Profile() {
  useDocumentTitle('My Profile')
  const { user, updateProfile, logout } = useAuth()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = TABS.some((t) => t.id === searchParams.get('tab')) ? searchParams.get('tab') : 'personal'
  const [confirmLogout, setConfirmLogout] = useState(false)

  function handleLogout() {
    logout()
    toast('Logged out.')
    navigate('/', { replace: true })
  }

  return (
    <>
      <header className="bg-ink pb-12 pt-32 lg:pt-40">
        <div className="container-x">
          <Breadcrumbs items={[{ label: 'Profile' }]} />
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <div className="flex items-center gap-6">
              <span className="flex h-20 w-20 items-center justify-center bg-lime font-display text-4xl font-extrabold text-ink sm:h-24 sm:w-24" aria-hidden="true">
                {initials(user.name)}
              </span>
              <div>
                <h1 className="font-display-tight text-display-md font-extrabold text-white">{user.name}</h1>
                <p className="mt-1 text-sm text-muted">
                  {user.email} · member since {formatDate(user.joinedAt.slice(0, 10), { month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <SecondaryButton to="/dashboard">Dashboard</SecondaryButton>
              <SecondaryButton icon={LogOut} onClick={() => setConfirmLogout(true)}>
                Log out
              </SecondaryButton>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-ink pb-24">
        <div className="container-x">
          <Tabs tabs={TABS} value={tab} onChange={(id) => setSearchParams({ tab: id }, { replace: true })} label="Profile sections">
            <div className="border-x border-b border-line bg-coal p-6 sm:p-10">
              {tab === 'personal' && <PersonalInfo key={user.email} user={user} onSave={updateProfile} />}
              {tab === 'goals' && <GoalList />}
              {tab === 'saved' && <SavedPanel />}
              {tab === 'bookings' && <BookingsPanel />}
              {tab === 'membership' && <MembershipPanel />}
              {tab === 'preferences' && <PreferencesPanel user={user} onSave={updateProfile} />}
            </div>
          </Tabs>
          <p className="mt-6 text-xs text-muted">
            Demo profile stored in this browser&apos;s LocalStorage.{' '}
            <Link to="/legal/privacy" className="underline underline-offset-2 hover:text-white">
              Privacy
            </Link>
          </p>
        </div>
      </section>

      <ConfirmationDialog
        open={confirmLogout}
        title="Log out?"
        message="Your saved workouts, bookings and progress stay in this browser for next time."
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </>
  )
}
