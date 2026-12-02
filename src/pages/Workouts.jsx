import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Database, Heart } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import ExerciseCard from '../components/cards/ExerciseCard.jsx'
import SearchInput from '../components/forms/SearchInput.jsx'
import FilterBar from '../components/forms/FilterBar.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import SkeletonCard from '../components/common/SkeletonCard.jsx'
import ErrorMessage from '../components/common/ErrorMessage.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import Pagination from '../components/common/Pagination.jsx'
import Modal from '../components/common/Modal.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import { DifficultyMeter } from '../components/cards/ProgramCard.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useFetch from '../hooks/useFetch.js'
import useDebounce from '../hooks/useDebounce.js'
import { useFitness } from '../hooks/useAuth.js'
import { getExercises } from '../services/api.js'
import { cn } from '../utils/helpers.js'

const PAGE_SIZE = 9
const MUSCLES = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body']
const EQUIPMENT = ['Barbell', 'Dumbbell', 'Kettlebell', 'Bodyweight', 'Cable', 'Machine']
const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

/**
 * Workouts — the exercise library.
 *
 * DATA FLOW
 * 1. useFetch(getExercises) performs an Axios GET request (with AbortController).
 * 2. While loading we show skeleton cards, on error an <ErrorMessage> with Retry.
 * 3. Filters are useState values; the visible list is derived with useMemo.
 * 4. Favourites come from FitnessContext and persist in LocalStorage.
 */
export default function Workouts() {
  useDocumentTitle('Workout Library')
  const { data: exercises, status, error, retry } = useFetch(getExercises)
  const { isFavorite, toggleFavorite, favorites } = useFitness()

  const [query, setQuery] = useState('')
  const [muscle, setMuscle] = useState('All')
  const [equipment, setEquipment] = useState('All')
  const [level, setLevel] = useState('All')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const debounced = useDebounce(query, 200)

  // Every filter change also resets the page (done in the handler, not an effect)
  const withPageReset = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const filtered = useMemo(() => {
    if (!exercises) return []
    const q = debounced.trim().toLowerCase()
    return exercises.filter(
      (ex) =>
        (muscle === 'All' || ex.muscle === muscle) &&
        (equipment === 'All' || ex.equipment === equipment) &&
        (level === 'All' || ex.difficulty === level) &&
        (!favoritesOnly || isFavorite(ex.id)) &&
        (!q || `${ex.name} ${ex.muscle} ${ex.equipment}`.toLowerCase().includes(q)),
    )
  }, [exercises, debounced, muscle, equipment, level, favoritesOnly, isFavorite])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function handleFavorite(exercise) {
    const added = toggleFavorite(exercise)
    toast.success(added ? `${exercise.name} saved to favourites` : `${exercise.name} removed`)
  }

  function changePage(next) {
    setPage(next)
    document.getElementById('library-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function resetFilters() {
    setQuery('')
    setMuscle('All')
    setEquipment('All')
    setLevel('All')
    setFavoritesOnly(false)
    setPage(1)
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Workouts' }]}
        eyebrow="Workout library"
        title={['Every lift.', 'Explained.']}
        description="Step-by-step instructions, sets, reps and coaching tips for the movements we teach on the floor. Save your favourites to build your own routine."
        aside={
          <p className="flex items-center gap-2 text-xs text-muted">
            <Database className="h-4 w-4 text-lime" aria-hidden="true" />
            Loaded with an Axios GET request
          </p>
        }
      />

      <div className="border-b border-line bg-coal">
        <div className="container-x flex flex-col gap-4 py-5">
          <div className="grid gap-3 md:grid-cols-[1fr_190px_190px_auto]">
            <SearchInput value={query} onChange={withPageReset(setQuery)} placeholder="Search exercises" label="Search exercises" />
            <FormInput
              as="select"
              name="equipment"
              aria-label="Equipment"
              value={equipment}
              onChange={(e) => withPageReset(setEquipment)(e.target.value)}
              options={[{ value: 'All', label: 'All equipment' }, ...EQUIPMENT]}
            />
            <FormInput
              as="select"
              name="level"
              aria-label="Difficulty"
              value={level}
              onChange={(e) => withPageReset(setLevel)(e.target.value)}
              options={[{ value: 'All', label: 'All levels' }, ...LEVELS]}
            />
            <button
              type="button"
              aria-pressed={favoritesOnly}
              onClick={() => withPageReset(setFavoritesOnly)(!favoritesOnly)}
              className={cn(
                'inline-flex h-12 items-center justify-center gap-2 border px-5 font-display text-[14px] font-bold uppercase tracking-[0.08em] transition-colors',
                favoritesOnly ? 'border-lime bg-lime text-ink' : 'border-line text-white hover:border-white/50',
              )}
            >
              <Heart className="h-4 w-4" fill={favoritesOnly ? 'currentColor' : 'none'} aria-hidden="true" />
              Favourites ({favorites.length})
            </button>
          </div>
          <FilterBar options={MUSCLES} value={muscle} onChange={withPageReset(setMuscle)} label="Filter by muscle group" />
        </div>
      </div>

      <section id="library-results" className="scroll-mt-[72px] bg-ink py-14 lg:py-20" aria-label="Exercises" aria-busy={status === 'loading'}>
        <div className="container-x">
          {/* 1. Loading state */}
          {status === 'loading' && (
            <>
              <p className="sr-only" role="status">
                Loading exercises…
              </p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: PAGE_SIZE }, (_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            </>
          )}

          {/* 2. Error state with retry */}
          {status === 'error' && (
            <ErrorMessage title="Could not load the library" message={error?.friendlyMessage ?? error?.message} onRetry={retry} />
          )}

          {/* 3. Success state */}
          {status === 'success' && (
            <>
              <p className="mb-8 text-sm text-muted" role="status">
                {filtered.length} exercise{filtered.length === 1 ? '' : 's'} · page {currentPage} of {totalPages}
              </p>
              {visible.length === 0 ? (
                // 4. Empty state
                <EmptyState
                  icon={favoritesOnly ? Heart : undefined}
                  title={favoritesOnly ? 'No favourites yet' : 'No exercises found'}
                  description={favoritesOnly ? 'Tap the heart on any exercise to save it here.' : 'Adjust your search or filters.'}
                >
                  <SecondaryButton onClick={resetFilters}>Reset filters</SecondaryButton>
                </EmptyState>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((exercise) => (
                    <ExerciseCard key={exercise.id} exercise={exercise} isFavorite={isFavorite(exercise.id)} onToggleFavorite={handleFavorite} onOpen={setSelected} />
                  ))}
                </div>
              )}
              <Pagination page={currentPage} totalPages={totalPages} onPageChange={changePage} className="mt-14" />
            </>
          )}
        </div>
      </section>

      {/* Exercise detail modal */}
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name ?? ''} eyebrow={selected ? `${selected.muscle} · ${selected.equipment}` : ''} size="lg">
        {selected && (
          <div className="grid gap-8 md:grid-cols-[1fr_220px]">
            <div>
              <h3 className="eyebrow mb-4 text-muted">How to perform it</h3>
              <ol className="space-y-4">
                {selected.instructions.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-surface font-display text-sm font-bold text-lime">{i + 1}</span>
                    <p className="pt-0.5 text-[15px] leading-relaxed text-white/90">{step}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 border-l-2 border-lime pl-4 text-[15px] text-white">
                <strong className="font-semibold">Coach tip:</strong> <span className="text-muted">{selected.tip}</span>
              </p>
            </div>
            <aside className="space-y-px bg-line">
              {[
                ['Sets', selected.sets],
                ['Reps', selected.reps],
                ['Rest', selected.rest],
                ['Level', <DifficultyMeter key="lvl" level={selected.difficulty} />],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between bg-coal px-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
                  <span className="font-display text-xl font-bold uppercase text-white">{value}</span>
                </div>
              ))}
              <div className="bg-coal pt-4">
                {isFavorite(selected.id) ? (
                  <SecondaryButton fullWidth size="sm" icon={Heart} onClick={() => handleFavorite(selected)}>
                    Remove favourite
                  </SecondaryButton>
                ) : (
                  <PrimaryButton fullWidth size="sm" arrow={false} icon={Heart} onClick={() => handleFavorite(selected)}>
                    Save favourite
                  </PrimaryButton>
                )}
              </div>
            </aside>
          </div>
        )}
      </Modal>
    </>
  )
}
