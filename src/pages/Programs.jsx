import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { SlidersHorizontal } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import ProgramCard from '../components/cards/ProgramCard.jsx'
import SearchInput from '../components/forms/SearchInput.jsx'
import FilterBar from '../components/forms/FilterBar.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useDebounce from '../hooks/useDebounce.js'
import { DIFFICULTIES, PROGRAM_CATEGORIES, programs } from '../data/programs.js'

const SORTS = [
  { value: 'popular', label: 'Most popular' },
  { value: 'duration', label: 'Shortest first' },
  { value: 'difficulty', label: 'Easiest first' },
  { value: 'az', label: 'A – Z' },
]
const LEVEL = { Beginner: 1, Intermediate: 2, Advanced: 3 }

/**
 * Programs — search, filter and sort.
 *
 * - `category` lives in the URL (?category=Boxing) via useSearchParams,
 *   so filtered views can be shared and the Back button works.
 * - search / difficulty / sort are local useState.
 * - The visible list is DERIVED with useMemo (filter + sort) — we never
 *   store filtered results in state, they are recalculated when inputs change.
 */
export default function Programs() {
  useDocumentTitle('Programs')
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') ?? 'All'

  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState('All')
  const [sort, setSort] = useState('popular')
  const debouncedQuery = useDebounce(query, 200)

  const setCategory = (value) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'All') next.delete('category')
    else next.set('category', value)
    setSearchParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    const filtered = programs
      .filter((p) => category === 'All' || p.category === category)
      .filter((p) => difficulty === 'All' || p.difficulty === difficulty)
      .filter((p) => !q || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q))

    const sorters = {
      popular: (a, b) => b.popularity - a.popularity,
      duration: (a, b) => a.weeks - b.weeks,
      difficulty: (a, b) => LEVEL[a.difficulty] - LEVEL[b.difficulty],
      az: (a, b) => a.title.localeCompare(b.title),
    }
    return [...filtered].sort(sorters[sort])
  }, [category, difficulty, sort, debouncedQuery])

  // Count per category for the filter chips
  const counts = useMemo(() => {
    const map = { All: programs.length }
    PROGRAM_CATEGORIES.forEach((c) => {
      map[c] = programs.filter((p) => p.category === c).length
    })
    return map
  }, [])

  const resetFilters = () => {
    setQuery('')
    setDifficulty('All')
    setSort('popular')
    setCategory('All')
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Programs' }]}
        eyebrow="Training programs"
        title={['Find your', 'program.']}
        description="Periodised, coached and measurable. Filter by discipline and level to find the plan that fits your goal."
        aside={
          <p className="font-display text-[7rem] font-extrabold leading-none text-white/10" aria-hidden="true">
            {String(programs.length).padStart(2, '0')}
          </p>
        }
      />

      {/* Sticky toolbar */}
      <div className="sticky top-[72px] z-30 border-b border-line bg-ink">
        <div className="container-x flex flex-col gap-4 py-4">
          <div className="grid gap-3 md:grid-cols-[1fr_200px_200px]">
            <SearchInput value={query} onChange={setQuery} placeholder="Search programs, e.g. boxing" label="Search programs" />
            <FormInput as="select" name="difficulty" aria-label="Difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} options={['All', ...DIFFICULTIES].map((d) => ({ value: d, label: d === 'All' ? 'All levels' : d }))} />
            <FormInput as="select" name="sort" aria-label="Sort programs" value={sort} onChange={(e) => setSort(e.target.value)} options={SORTS} />
          </div>
          <FilterBar options={PROGRAM_CATEGORIES} value={category} onChange={setCategory} counts={counts} label="Filter by category" />
        </div>
      </div>

      <section className="bg-ink py-14 lg:py-20" aria-label="Program results">
        <div className="container-x">
          <p className="mb-8 flex items-center gap-2 text-sm text-muted" role="status">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Showing <strong className="text-white">{results.length}</strong> of {programs.length} programs
          </p>

          {results.length === 0 ? (
            <EmptyState title="No programs found" description="Try a different search term or clear the filters to see every program.">
              <SecondaryButton onClick={resetFilters}>Reset filters</SecondaryButton>
            </EmptyState>
          ) : (
            <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {results.map((program, i) => (
                  <motion.div
                    key={program.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProgramCard program={program} index={i} priority={i < 3} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
