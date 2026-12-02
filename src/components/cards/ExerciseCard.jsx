import { Heart, Maximize2 } from 'lucide-react'
import { motion } from 'motion/react'
import { DifficultyMeter } from './ProgramCard.jsx'
import { cn, pad } from '../../utils/helpers.js'

/**
 * ExerciseCard — typographic card for the Workout Library.
 *
 * Props (functions as props!):
 *   exercise          (object)
 *   isFavorite        (boolean)
 *   onToggleFavorite  (function) called with the exercise
 *   onOpen            (function) opens the detail modal
 */
export default function ExerciseCard({ exercise, isFavorite, onToggleFavorite, onOpen }) {
  return (
    <article className="group relative flex h-full min-h-[260px] flex-col border border-line bg-coal p-6 transition-colors duration-300 hover:border-white/40">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-bold tabular-nums text-muted">{pad(exercise.id)}</span>
          <span className="bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">{exercise.muscle}</span>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => onToggleFavorite(exercise)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${exercise.name} from favourites` : `Save ${exercise.name} to favourites`}
          className={cn(
            'relative z-10 flex h-10 w-10 items-center justify-center border transition-colors duration-200',
            isFavorite ? 'border-lime bg-lime text-ink' : 'border-line text-muted hover:border-white hover:text-white',
          )}
        >
          <Heart className="h-4 w-4" fill={isFavorite ? 'currentColor' : 'none'} />
        </motion.button>
      </div>

      <h3 className="mt-8 font-display text-[1.9rem] font-extrabold uppercase leading-[0.95] text-white">
        <button type="button" onClick={() => onOpen(exercise)} className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
          {exercise.name}
        </button>
      </h3>
      <p className="mt-2 text-sm text-muted">{exercise.equipment}</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <dl className="flex gap-6">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Sets</dt>
            <dd className="font-display text-2xl font-bold text-white">{exercise.sets}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Reps</dt>
            <dd className="font-display text-2xl font-bold text-white">{exercise.reps}</dd>
          </div>
        </dl>
        <div className="flex flex-col items-end gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">
          <DifficultyMeter level={exercise.difficulty} />
          <span className="inline-flex items-center gap-1.5 text-muted transition-colors group-hover:text-lime">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /> Details
          </span>
        </div>
      </div>
      <span className="pointer-events-none absolute inset-0 hidden border-2 border-lime group-has-[h3_button:focus-visible]:block" aria-hidden="true" />
    </article>
  )
}
