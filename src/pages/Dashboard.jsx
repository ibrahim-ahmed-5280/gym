import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Activity, CalendarDays, Check, Clock, Dumbbell, Flame, Heart, RotateCcw, Target, Trophy } from 'lucide-react'
import StatCard from '../components/cards/StatCard.jsx'
import GoalList from '../components/dashboard/GoalList.jsx'
import { MinutesChart, SessionsChart } from '../components/dashboard/TrainingCharts.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import ConfirmationDialog from '../components/common/ConfirmationDialog.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useAuth, useFitness } from '../hooks/useAuth.js'
import { WEEKDAYS, cn, formatDate, formatPrice, startOfWeek, timeAgo, toISODate } from '../utils/helpers.js'

const WEEKS = 9

/** Aggregate the workout log (a map of ISO date -> entry) into weekly rows */
function buildWeeklySeries(log) {
  const thisMonday = startOfWeek(new Date())
  return Array.from({ length: WEEKS }, (_, i) => {
    const monday = new Date(thisMonday)
    monday.setDate(monday.getDate() - (WEEKS - 1 - i) * 7)
    let minutes = 0
    let sessions = 0
    for (let d = 0; d < 7; d += 1) {
      const day = new Date(monday)
      day.setDate(day.getDate() + d)
      const entry = log[toISODate(day)]
      if (entry) {
        minutes += entry.minutes
        sessions += 1
      }
    }
    const label = i === WEEKS - 1 ? 'This wk' : monday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    return { label, minutes, sessions }
  })
}

/** Consecutive days with a logged workout, counting back from today (or yesterday) */
function currentStreak(log) {
  const day = new Date()
  if (!log[toISODate(day)]) day.setDate(day.getDate() - 1)
  let streak = 0
  while (log[toISODate(day)]) {
    streak += 1
    day.setDate(day.getDate() - 1)
  }
  return streak
}

function Card({ title, action, children, className }) {
  return (
    <section className={cn('border border-line bg-coal p-5 sm:p-6', className)} aria-label={title}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-white">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

const SmallLink = ({ to, children }) => (
  <Link to={to} className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime">
    {children}
  </Link>
)

/**
 * Dashboard overview — everything is derived from FitnessContext data that
 * persists in LocalStorage. useMemo avoids recomputing the chart series on
 * unrelated re-renders.
 */
export default function Dashboard() {
  useDocumentTitle('Dashboard')
  const { user } = useAuth()
  const { workoutLog, toggleWorkoutDay, bookings, favorites, membership, enrollments, activity, resetDemoData } = useFitness()
  const [confirmReset, setConfirmReset] = useState(false)

  const series = useMemo(() => buildWeeklySeries(workoutLog), [workoutLog])
  const streak = useMemo(() => currentStreak(workoutLog), [workoutLog])
  const thisWeek = series[series.length - 1]
  const lastWeek = series[series.length - 2]
  const today = toISODate()
  const monday = startOfWeek(new Date())
  const weekDays = WEEKDAYS.map((name, i) => {
    const date = new Date(monday)
    date.setDate(date.getDate() + i)
    const iso = toISODate(date)
    return { name, iso, day: date.getDate(), done: Boolean(workoutLog[iso]), future: iso > today, isToday: iso === today }
  })

  const upcoming = bookings
    .filter((b) => b.status === 'confirmed' && b.date >= today)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  function handleToggle(day) {
    toggleWorkoutDay(day.iso)
    toast.success(day.done ? `${day.name} unmarked` : `${day.name} workout logged`)
  }

  function handleReset() {
    resetDemoData()
    setConfirmReset(false)
    toast.success('Demo progress data reset.')
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      {/* Welcome */}
      <section className="grid gap-6 border border-line bg-coal p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm text-muted">
            {greeting}, <time dateTime={today}>{formatDate(today, { weekday: 'long', month: 'long', day: 'numeric' })}</time>
          </p>
          <h1 className="mt-2 font-display-tight text-display-md font-extrabold text-white">
            Let&apos;s work, <span className="text-lime">{user.name.split(' ')[0]}.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            {thisWeek.sessions === 0
              ? 'No workouts logged this week yet — tick off today in the tracker below.'
              : `${thisWeek.sessions} workout${thisWeek.sessions === 1 ? '' : 's'} and ${thisWeek.minutes} minutes logged this week.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton to="/booking" size="sm">
            Book a session
          </PrimaryButton>
          <SecondaryButton to="/workouts" size="sm" icon={Dumbbell}>
            Find a workout
          </SecondaryButton>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard variant="panel" icon={Flame} label="Workouts this week" value={thisWeek.sessions} suffix="/ 7" detail={`${lastWeek.sessions} last week`} />
        <StatCard variant="panel" icon={Clock} label="Minutes this week" value={thisWeek.minutes} suffix="min" detail={`${lastWeek.minutes} min last week`} />
        <StatCard variant="panel" icon={Trophy} label="Current streak" value={streak} suffix={streak === 1 ? 'day' : 'days'} detail="Consecutive training days" />
        <StatCard variant="panel" icon={CalendarDays} label="Upcoming sessions" value={upcoming.length} detail={upcoming[0] ? `Next: ${formatDate(upcoming[0].date)}` : 'Nothing booked yet'} />
      </div>

      {/* Weekly tracker */}
      <Card title="This week" action={<span className="text-xs text-muted">Tap a day to log a workout</span>}>
        <ul className="grid grid-cols-7 gap-1.5 sm:gap-3">
          {weekDays.map((day) => (
            <li key={day.iso}>
              <button
                type="button"
                onClick={() => handleToggle(day)}
                disabled={day.future}
                aria-pressed={day.done}
                aria-label={`${day.name} ${day.day}${day.done ? ', workout logged' : ''}${day.future ? ', upcoming' : ''}`}
                className={cn(
                  'flex aspect-square w-full flex-col items-center justify-center gap-1 border transition-colors sm:aspect-[4/3]',
                  day.done ? 'border-lime bg-lime text-ink' : 'border-line text-white hover:border-white/50',
                  day.future && 'cursor-not-allowed opacity-35 hover:border-line',
                  day.isToday && !day.done && 'border-white',
                )}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px]">{day.name}</span>
                {day.done ? <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" /> : <span className="font-display text-xl font-bold leading-none sm:text-2xl">{day.day}</span>}
              </button>
            </li>
          ))}
        </ul>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-2">
        <MinutesChart data={series} />
        <SessionsChart data={series} />
      </div>
      <p className="-mt-3 text-xs text-muted">Earlier weeks are pre-filled demo data so the charts have something to show. Your own ticks update this week.</p>

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Goals */}
        <Card title="Goals" className="xl:col-span-7" action={<SmallLink to="/profile?tab=goals">Profile</SmallLink>}>
          <GoalList />
        </Card>

        {/* Membership */}
        <Card title="Membership" className="xl:col-span-5">
          {membership ? (
            <div className="border border-lime bg-ink p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="font-display text-4xl font-extrabold uppercase leading-none text-white">{membership.planName}</p>
                <span className="bg-lime px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">Active</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                {formatPrice(membership.price)} / {membership.billing === 'yearly' ? 'year' : 'month'} · since {formatDate(membership.startDate)}
              </p>
              <DemoBadge className="mt-5">Demo · no payment taken</DemoBadge>
            </div>
          ) : (
            <div className="border border-dashed border-line p-5">
              <p className="text-sm text-muted">No membership selected yet.</p>
              <PrimaryButton to="/membership" size="sm" className="mt-4">
                Choose a plan
              </PrimaryButton>
            </div>
          )}
          <div className="mt-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Enrolled programs</p>
            {enrollments.length === 0 ? (
              <p className="text-sm text-muted">
                None yet.{' '}
                <Link to="/programs" className="font-semibold text-white underline underline-offset-2 hover:text-lime">
                  Browse programs
                </Link>
              </p>
            ) : (
              <ul className="space-y-2">
                {enrollments.map((e) => (
                  <li key={e.programId}>
                    <Link to={`/programs/${e.programId}`} className="flex items-center justify-between border border-line px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40">
                      {e.title} <Target className="h-4 w-4 text-lime" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Upcoming sessions */}
        <Card title="Upcoming" action={<SmallLink to="/dashboard/sessions">All sessions</SmallLink>}>
          {upcoming.length === 0 ? (
            <p className="text-sm text-muted">
              No sessions booked.{' '}
              <Link to="/booking" className="font-semibold text-white underline underline-offset-2 hover:text-lime">
                Book one
              </Link>
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {upcoming.slice(0, 3).map((b) => (
                <li key={b.id} className="flex items-center gap-4 py-3">
                  <span className="flex w-14 shrink-0 flex-col items-center bg-surface py-2">
                    <span className="text-[10px] font-semibold uppercase text-muted">{formatDate(b.date, { month: 'short' })}</span>
                    <span className="font-display text-2xl font-bold leading-none text-white">{formatDate(b.date, { day: 'numeric' })}</span>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{b.trainerName}</p>
                    <p className="truncate text-xs text-muted">
                      {b.time} · {b.programTitle}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Saved */}
        <Card title="Saved" action={<SmallLink to="/dashboard/saved">View all</SmallLink>}>
          {favorites.length === 0 ? (
            <p className="text-sm text-muted">
              Nothing saved yet.{' '}
              <Link to="/workouts" className="font-semibold text-white underline underline-offset-2 hover:text-lime">
                Open the library
              </Link>
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {favorites.slice(0, 4).map((f) => (
                <li key={f.id} className="flex items-center gap-3 py-3">
                  <Heart className="h-4 w-4 shrink-0 text-lime" fill="currentColor" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{f.name}</p>
                    <p className="text-xs text-muted">
                      {f.sets} × {f.reps} · {f.muscle}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Activity */}
        <Card title="Activity">
          {activity.length === 0 ? (
            <p className="text-sm text-muted">Your recent actions will appear here.</p>
          ) : (
            <ul className="space-y-3">
              {activity.slice(0, 5).map((a) => (
                <li key={a.id} className="flex gap-3">
                  <Activity className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm text-white">{a.text}</p>
                    <p className="text-xs text-muted">{timeAgo(a.at)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-muted">All dashboard data is stored in this browser&apos;s LocalStorage.</p>
        <SecondaryButton size="sm" icon={RotateCcw} onClick={() => setConfirmReset(true)}>
          Reset demo data
        </SecondaryButton>
      </div>

      <ConfirmationDialog
        open={confirmReset}
        title="Reset progress data?"
        message="The workout log, goals and activity feed return to their demo defaults. Bookings, favourites and membership are kept."
        confirmLabel="Reset"
        danger
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  )
}
