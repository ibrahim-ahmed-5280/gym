import { Reveal, SplitHeadline } from '../animations/Reveal.jsx'
import { cn } from '../../utils/helpers.js'

/**
 * SectionHeading — the editorial heading used at the top of most sections.
 *
 * Props:
 *   eyebrow     small label above the title
 *   index       optional section number, e.g. "03"
 *   title       string OR array of strings (each string = one animated line)
 *   description supporting paragraph
 *   tone        'dark' | 'light' — matches the section background
 *   align       'left' | 'center'
 *   size        'lg' | 'md'
 *   as          heading level (h1 for page headers, h2 by default)
 *   children    optional actions rendered on the right (e.g. "View all")
 */
export default function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  tone = 'dark',
  align = 'left',
  size = 'lg',
  as = 'h2',
  className,
  children,
}) {
  const lines = Array.isArray(title) ? title : [title]
  const isLight = tone === 'light'

  return (
    <div
      className={cn(
        'flex flex-col gap-8',
        children && 'lg:flex-row lg:items-end lg:justify-between',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('max-w-4xl', align === 'center' && 'mx-auto')}>
        {(eyebrow || index) && (
          <Reveal y={12}>
            <p className={cn('eyebrow mb-5 flex items-center gap-3', align === 'center' && 'justify-center', isLight ? 'text-dark' : 'text-lime')}>
              <span className={cn('inline-block h-2 w-2', isLight ? 'bg-dark' : 'bg-lime')} aria-hidden="true" />
              {index && <span className={isLight ? 'text-graphite' : 'text-muted'}>{index}</span>}
              {index && eyebrow && <span className={cn('h-px w-6', isLight ? 'bg-dark/30' : 'bg-white/25')} aria-hidden="true" />}
              <span>{eyebrow}</span>
            </p>
          </Reveal>
        )}
        <SplitHeadline
          as={as}
          lines={lines}
          className={cn(
            'font-display-tight font-extrabold',
            size === 'lg' ? 'text-display-lg' : 'text-display-md',
            isLight ? 'text-dark' : 'text-white',
          )}
        />
        {description && (
          <Reveal delay={0.15}>
            <p className={cn('mt-6 max-w-2xl text-base leading-relaxed sm:text-lg', align === 'center' && 'mx-auto', isLight ? 'text-graphite' : 'text-muted')}>
              {description}
            </p>
          </Reveal>
        )}
      </div>
      {children && (
        <Reveal delay={0.2} className="shrink-0">
          {children}
        </Reveal>
      )}
    </div>
  )
}
