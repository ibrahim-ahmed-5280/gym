import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import SmartImage from '../common/SmartImage.jsx'
import { Reveal, SplitHeadline } from '../animations/Reveal.jsx'
import { cn } from '../../utils/helpers.js'

/** Breadcrumb trail: items = [{ to, label }] — the last item is the current page */
export function Breadcrumbs({ items, tone = 'dark', className }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn('flex flex-wrap items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em]', tone === 'light' ? 'text-graphite' : 'text-muted')}>
        <li>
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            {i === items.length - 1 || !item.to ? (
              <span aria-current="page" className="text-white">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * PageHeader — the opening section of inner pages.
 *
 * variant="type"   oversized typography only (default)
 * variant="split"  typography left, photograph right
 *
 * Props: eyebrow, title (array of lines), description, image (photo id),
 * imageAlt, crumbs (breadcrumb items), aside (node shown on the right of
 * the typographic variant), children (extra content under the description).
 */
export default function PageHeader({ eyebrow, title, description, image, imageAlt = '', crumbs, aside, variant = 'type', children, className }) {
  const lines = Array.isArray(title) ? title : [title]

  if (variant === 'split') {
    return (
      <section className={cn('border-b border-line bg-ink pt-[72px]', className)}>
        <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-20">
          <div className="lg:col-span-7">
            {crumbs && <Breadcrumbs items={crumbs} className="mb-10" />}
            {eyebrow && (
              <Reveal y={10}>
                <p className="eyebrow mb-6 flex items-center gap-3 text-lime">
                  <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" />
                  {eyebrow}
                </p>
              </Reveal>
            )}
            <SplitHeadline as="h1" animateOnMount delay={0.1} lines={lines} className="font-display-tight text-display-xl font-extrabold text-white" />
            {description && (
              <Reveal delay={0.25}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
              </Reveal>
            )}
            {children && <Reveal delay={0.3} className="mt-10">{children}</Reveal>}
          </div>
          {image && (
            <Reveal delay={0.15} y={40} className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden bg-surface lg:aspect-[4/5]">
                <SmartImage id={image} alt={imageAlt} priority aspect={4 / 5} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full" />
              </div>
            </Reveal>
          )}
        </div>
      </section>
    )
  }

  return (
    <section className={cn('border-b border-line bg-ink pt-[72px]', className)}>
      <div className="container-x py-14 lg:py-20">
        {crumbs && <Breadcrumbs items={crumbs} className="mb-10" />}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-5xl">
            {eyebrow && (
              <Reveal y={10}>
                <p className="eyebrow mb-6 flex items-center gap-3 text-lime">
                  <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" />
                  {eyebrow}
                </p>
              </Reveal>
            )}
            <SplitHeadline as="h1" animateOnMount delay={0.1} lines={lines} className="font-display-tight text-display-xl font-extrabold text-white" />
            {description && (
              <Reveal delay={0.25}>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
              </Reveal>
            )}
          </div>
          {aside && <Reveal delay={0.3} className="shrink-0">{aside}</Reveal>}
        </div>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  )
}
