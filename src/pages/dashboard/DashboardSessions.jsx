import { useState } from 'react'
import toast from 'react-hot-toast'
import { CalendarX2, X } from 'lucide-react'
import Tabs from '../../components/common/Tabs.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import ConfirmationDialog from '../../components/common/ConfirmationDialog.jsx'
import useDocumentTitle from '../../hooks/useDocumentTitle.js'
import { useFitness } from '../../hooks/useAuth.js'
import { cn, formatDate, toISODate } from '../../utils/helpers.js'

/** Sessions — bookings split into upcoming / past / cancelled tabs */
export default function DashboardSessions() {
  useDocumentTitle('My sessions')
  const { bookings, cancelBooking } = useFitness()
  const [tab, setTab] = useState('upcoming')
  const [toCancel, setToCancel] = useState(null)
  const today = toISODate()

  const groups = {
    upcoming: bookings.filter((b) => b.status === 'confirmed' && b.date >= today).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
    past: bookings.filter((b) => b.status === 'confirmed' && b.date < today),
    cancelled: bookings.filter((b) => b.status === 'cancelled'),
  }
  const tabs = [
    { id: 'upcoming', label: 'Upcoming', count: groups.upcoming.length },
    { id: 'past', label: 'Past', count: groups.past.length },
    { id: 'cancelled', label: 'Cancelled', count: groups.cancelled.length },
  ]
  const list = groups[tab]

  function handleCancel() {
    cancelBooking(toCancel.id)
    toast('Session cancelled.')
    setToCancel(null)
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display-tight text-display-sm font-extrabold text-white">Coaching sessions</h1>
        <PrimaryButton to="/booking" size="sm">
          Book a session
        </PrimaryButton>
      </div>

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Session status">
        <div className="border-x border-b border-line bg-coal">
          {list.length === 0 ? (
            <EmptyState icon={CalendarX2} title={`No ${tab} sessions`} description={tab === 'upcoming' ? 'Book a session with one of our coaches.' : 'Nothing here yet.'} className="border-0" />
          ) : (
            <ul>
              {list.map((b) => (
                <li key={b.id} className="grid gap-4 border-b border-line px-5 py-5 last:border-b-0 sm:grid-cols-[130px_1fr_auto] sm:items-center">
                  <div>
                    <p className="font-display text-2xl font-extrabold uppercase leading-none text-white">{formatDate(b.date, { month: 'short', day: 'numeric' })}</p>
                    <p className="mt-1 text-sm text-muted">
                      {formatDate(b.date, { weekday: 'short' })} · {b.time}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xl font-bold uppercase text-white">{b.trainerName}</p>
                    <p className="text-sm text-muted">{b.programTitle}</p>
                    {b.notes && <p className="mt-1 truncate text-xs text-muted/80">“{b.notes}”</p>}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn('px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', b.status === 'confirmed' ? 'bg-lime text-ink' : 'bg-surface text-muted')}>
                      {tab === 'past' ? 'completed' : b.status}
                    </span>
                    {tab === 'upcoming' && (
                      <button
                        type="button"
                        onClick={() => setToCancel(b)}
                        className="inline-flex h-9 items-center gap-1.5 border border-line px-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-error hover:text-error"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" /> Cancel
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Tabs>
      <p className="text-xs text-muted">Demo bookings are stored in this browser only. No coach is notified.</p>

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
    </div>
  )
}
