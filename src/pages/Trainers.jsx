import { useMemo, useState } from 'react'
import PageHeader from '../components/sections/PageHeader.jsx'
import TrainerCard from '../components/cards/TrainerCard.jsx'
import SearchInput from '../components/forms/SearchInput.jsx'
import FilterBar from '../components/forms/FilterBar.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import { Stagger, StaggerItem } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useDebounce from '../hooks/useDebounce.js'
import { SPECIALTIES, trainers } from '../data/trainers.js'

/** Trainers directory — search by name/role and filter by specialty */
export default function Trainers() {
  useDocumentTitle('Trainers')
  const [query, setQuery] = useState('')
  const [specialty, setSpecialty] = useState('All')
  const debounced = useDebounce(query, 200)

  const results = useMemo(() => {
    const q = debounced.trim().toLowerCase()
    return trainers
      .filter((t) => specialty === 'All' || t.specialties.includes(specialty))
      .filter((t) => !q || `${t.name} ${t.role} ${t.specialties.join(' ')}`.toLowerCase().includes(q))
  }, [debounced, specialty])

  const totalYears = trainers.reduce((sum, t) => sum + t.experience, 0)

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Trainers' }]}
        eyebrow="The coaching team"
        title={['Meet the', 'coaches.']}
        description="Certified specialists with decades of combined experience. Find the coach who fits your goal — then book a session."
        aside={
          <dl className="flex gap-10">
            <div className="flex flex-col-reverse">
              <dt className="eyebrow mt-2 text-muted">Coaches</dt>
              <dd className="font-display text-7xl font-extrabold leading-none text-white">{trainers.length}</dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="eyebrow mt-2 text-muted">Years combined</dt>
              <dd className="font-display text-7xl font-extrabold leading-none text-lime">{totalYears}</dd>
            </div>
          </dl>
        }
      >
        <div className="flex flex-col gap-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search by name or specialty" label="Search trainers" className="max-w-xl" />
          <FilterBar options={SPECIALTIES} value={specialty} onChange={setSpecialty} label="Filter by specialty" />
        </div>
      </PageHeader>

      <section className="bg-ink py-16 lg:py-24" aria-label="Trainer directory">
        <div className="container-x">
          <p className="mb-10 text-sm text-muted" role="status">
            {results.length} {results.length === 1 ? 'coach' : 'coaches'} found
          </p>
          {results.length === 0 ? (
            <EmptyState title="No coaches match" description="Try another name or specialty.">
              <SecondaryButton
                onClick={() => {
                  setQuery('')
                  setSpecialty('All')
                }}
              >
                Clear filters
              </SecondaryButton>
            </EmptyState>
          ) : (
            <Stagger key={`${specialty}-${debounced}`} className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((trainer, i) => (
                <StaggerItem key={trainer.id}>
                  <TrainerCard trainer={trainer} tone="dark" priority={i < 4} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>
    </>
  )
}
