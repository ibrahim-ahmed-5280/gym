import { Minus, Plus } from 'lucide-react'
import { useFitness } from '../../hooks/useAuth.js'
import { cn } from '../../utils/helpers.js'

/**
 * GoalList — goals with +/- controls and progress bars.
 * Reads and updates goals from FitnessContext (useContext via useFitness),
 * so the Dashboard and Profile stay in sync automatically.
 */
export default function GoalList({ columns = 2, className }) {
  const { goals, updateGoal } = useFitness()
  return (
    <ul className={cn('grid gap-3', columns === 2 && 'sm:grid-cols-2', className)}>
      {goals.map((g) => {
        const pct = Math.min(100, Math.round((g.current / g.target) * 100))
        return (
          <li key={g.id} className="border border-line bg-ink p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-lg font-extrabold uppercase leading-tight text-white">{g.label}</p>
                <p className="mt-1 text-sm tabular-nums text-muted">
                  <span className="font-semibold text-white">{g.current}</span> / {g.target} {g.unit}
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => updateGoal(g.id, -1)}
                  aria-label={`Decrease ${g.label}`}
                  className="flex h-9 w-9 items-center justify-center border border-line text-white transition-colors hover:border-white/50"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => updateGoal(g.id, 1)}
                  aria-label={`Increase ${g.label}`}
                  className="flex h-9 w-9 items-center justify-center bg-lime text-ink transition-colors hover:bg-lime-hover"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-1.5 flex-1 bg-surface" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${g.label} progress`}>
                <div className="h-full bg-lime transition-[width] duration-500" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-10 text-right text-xs font-semibold tabular-nums text-muted">{pct}%</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
