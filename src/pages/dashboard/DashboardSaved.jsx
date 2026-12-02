import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Heart, Trash2 } from 'lucide-react'
import EmptyState from '../../components/common/EmptyState.jsx'
import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import FilterBar from '../../components/forms/FilterBar.jsx'
import useDocumentTitle from '../../hooks/useDocumentTitle.js'
import { useFitness } from '../../hooks/useAuth.js'

/** Saved workouts — favourites from the exercise library, grouped by muscle */
export default function DashboardSaved() {
  useDocumentTitle('Saved workouts')
  const { favorites, toggleFavorite } = useFitness()
  const [muscle, setMuscle] = useState('All')

  const muscles = useMemo(() => [...new Set(favorites.map((f) => f.muscle))], [favorites])
  const activeMuscle = muscle === 'All' || muscles.includes(muscle) ? muscle : 'All'
  const visible = activeMuscle === 'All' ? favorites : favorites.filter((f) => f.muscle === activeMuscle)
  const totalSets = favorites.reduce((sum, f) => sum + Number(f.sets || 0), 0)

  function remove(exercise) {
    toggleFavorite(exercise)
    toast(`${exercise.name} removed`)
  }

  if (favorites.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px]">
        <EmptyState icon={Heart} title="No saved workouts" description="Tap the heart on any exercise in the library to build your own routine here.">
          <PrimaryButton to="/workouts">Open the library</PrimaryButton>
        </EmptyState>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display-tight text-display-sm font-extrabold text-white">Your routine</h1>
          <p className="mt-2 text-sm text-muted">
            {favorites.length} exercise{favorites.length === 1 ? '' : 's'} · {totalSets} working sets
          </p>
        </div>
        <PrimaryButton to="/workouts" size="sm">
          Add exercises
        </PrimaryButton>
      </div>

      {muscles.length > 1 && <FilterBar options={muscles} value={activeMuscle} onChange={setMuscle} label="Filter saved workouts by muscle" />}

      <ol className="border border-line bg-coal">
        {visible.map((f, i) => (
          <li key={f.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line px-5 py-4 last:border-b-0">
            <span className="font-display text-2xl font-extrabold tabular-nums text-muted/60">{String(i + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-bold uppercase text-white">{f.name}</p>
              <p className="text-sm text-muted">
                {f.muscle} · {f.equipment}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="hidden font-display text-xl font-bold tabular-nums text-white sm:block">
                {f.sets} × {f.reps}
              </p>
              <button type="button" onClick={() => remove(f)} className="flex h-10 w-10 items-center justify-center border border-line text-muted transition-colors hover:border-error hover:text-error" aria-label={`Remove ${f.name}`}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
