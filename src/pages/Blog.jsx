import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import PageHeader from '../components/sections/PageHeader.jsx'
import BlogCard from '../components/cards/BlogCard.jsx'
import SmartImage from '../components/common/SmartImage.jsx'
import SearchInput from '../components/forms/SearchInput.jsx'
import FilterBar from '../components/forms/FilterBar.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import Pagination from '../components/common/Pagination.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import ArrowLink from '../components/common/ArrowLink.jsx'
import { Reveal } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useDebounce from '../hooks/useDebounce.js'
import { BLOG_CATEGORIES, posts } from '../data/blog.js'
import { formatDate } from '../utils/helpers.js'

const PAGE_SIZE = 6

/**
 * Blog — featured article + searchable, filterable, paginated grid.
 * The category lives in the URL (?category=Nutrition) so filtered views
 * can be shared and survive a refresh.
 */
export default function Blog() {
  useDocumentTitle('Journal')
  const [searchParams, setSearchParams] = useSearchParams()
  const category = BLOG_CATEGORIES.includes(searchParams.get('category')) ? searchParams.get('category') : 'All'
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const debounced = useDebounce(query, 200)

  const featured = posts.find((p) => p.featured) ?? posts[0]
  const counts = useMemo(() => Object.fromEntries(BLOG_CATEGORIES.map((c) => [c, posts.filter((p) => p.category === c).length])), [])

  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase()
    return posts
      .filter((p) => (category === 'All' || p.category === category) && (!q || `${p.title} ${p.excerpt} ${p.author}`.toLowerCase().includes(q)))
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [category, debounced])

  // Hide the featured post from the grid only on the unfiltered first view
  const showFeatured = category === 'All' && !debounced
  const list = showFeatured ? filtered.filter((p) => p.slug !== featured.slug) : filtered
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = list.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function changeCategory(next) {
    setPage(1)
    setSearchParams(next === 'All' ? {} : { category: next }, { replace: true })
  }

  function changePage(next) {
    setPage(next)
    document.getElementById('journal-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Journal' }]}
        eyebrow="The IRONCORE journal"
        title={['Train smarter.', 'Read here.']}
        description="Practical, no-nonsense articles on training, nutrition, recovery and mindset — written by our coaching team."
      />

      {showFeatured && (
        <section className="bg-ink pb-16 lg:pb-24" aria-label="Featured article">
          <div className="container-x">
            <Reveal>
              <article className="group relative grid overflow-hidden border border-line bg-coal lg:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[460px]">
                  <SmartImage
                    id={featured.image}
                    alt=""
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-0 top-0 bg-lime px-3 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink">Featured</span>
                </div>
                <div className="flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {featured.category} · {featured.readTime} min read
                    </p>
                    <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold uppercase leading-[0.92] text-white">
                      <Link to={`/blog/${featured.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-lime group-hover:decoration-4 group-hover:underline-offset-8">
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="mt-5 text-[16px] leading-relaxed text-muted">{featured.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-line pt-6">
                    <p className="text-sm text-muted">
                      {featured.author} · <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                    </p>
                    <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-lime">Read article →</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      <section id="journal-grid" className="scroll-mt-[72px] bg-bone py-16 text-dark lg:py-24">
        <div className="container-x">
          <div className="mb-12 flex flex-col gap-5 border-b border-line-light pb-8 lg:flex-row lg:items-center lg:justify-between">
            <FilterBar options={BLOG_CATEGORIES} value={category} onChange={changeCategory} counts={counts} label="Filter articles by category" tone="light" />
            <SearchInput
              value={query}
              onChange={(v) => {
                setQuery(v)
                setPage(1)
              }}
              placeholder="Search articles"
              label="Search articles"
              tone="light"
              className="lg:w-80"
            />
          </div>

          <p className="mb-8 text-sm text-graphite" role="status">
            {list.length} article{list.length === 1 ? '' : 's'}
            {category !== 'All' && ` in ${category}`}
          </p>

          {visible.length === 0 ? (
            <EmptyState tone="light" title="No articles found" description="Try another keyword or category.">
              <SecondaryButton
                tone="light"
                onClick={() => {
                  setQuery('')
                  changeCategory('All')
                }}
              >
                Clear filters
              </SecondaryButton>
            </EmptyState>
          ) : (
            <motion.div layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((post) => (
                  <motion.div key={post.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
                    <BlogCard post={post} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          <Pagination page={currentPage} totalPages={totalPages} onPageChange={changePage} tone="light" className="mt-16" />
        </div>
      </section>

      <section className="bg-ink py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="font-display-tight text-display-sm font-extrabold text-white">Reading is good. Training is better.</p>
          <ArrowLink to="/programs">Explore programs</ArrowLink>
        </div>
      </section>
    </>
  )
}
