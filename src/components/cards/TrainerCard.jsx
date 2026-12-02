import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SmartImage from '../common/SmartImage.jsx'
import SocialLinks from '../common/SocialLinks.jsx'
import { cn } from '../../utils/helpers.js'

/**
 * TrainerCard — portrait-led profile card.
 * Black & white portrait turns to colour on hover/focus (CSS filter — not a gradient).
 *
 * Props: trainer (object), tone ('light' | 'dark'), priority (boolean)
 * The name is a "stretched link" covering the whole card, while the social
 * links sit above it (z-10) so they stay independently clickable.
 */
export default function TrainerCard({ trainer, tone = 'light', priority = false, className }) {
  const light = tone === 'light'
  const networks = Object.keys(trainer.socials)

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        <SmartImage
          id={trainer.image}
          alt={`Portrait of ${trainer.name}, ${trainer.role}`}
          aspect={3 / 4}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="h-full w-full grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-has-[a:focus-visible]:grayscale-0"
        />
        <span className="absolute bottom-0 left-0 bg-lime px-3 py-2 font-display text-lg font-extrabold uppercase leading-none text-ink">
          {trainer.experience} yrs
          <span className="sr-only"> of experience</span>
        </span>
        <div className="absolute right-3 top-3 z-10 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
          <SocialLinks networks={networks} size="sm" label={trainer.name} className="flex-col [&_a]:bg-ink/80" />
        </div>
      </div>

      <div className={cn('flex items-start justify-between gap-4 border-b pb-5 pt-5', light ? 'border-line-light' : 'border-line')}>
        <div>
          <h3 className={cn('font-display text-3xl font-extrabold uppercase leading-none', light ? 'text-dark' : 'text-white')}>
            <Link to={`/trainers/${trainer.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {trainer.name}
            </Link>
          </h3>
          <p className={cn('mt-2 text-sm font-medium', light ? 'text-graphite' : 'text-muted')}>{trainer.role}</p>
          <p className={cn('mt-1 text-xs uppercase tracking-[0.14em]', light ? 'text-graphite' : 'text-muted')}>{trainer.specialties.join(' · ')}</p>
        </div>
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-300',
            light ? 'border-dark/20 text-dark group-hover:border-dark group-hover:bg-dark group-hover:text-lime' : 'border-line text-white group-hover:border-lime group-hover:bg-lime group-hover:text-ink',
          )}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <span className="sr-only">View profile</span>
      <span className="pointer-events-none absolute -inset-2 hidden border-2 border-lime group-has-[a:focus-visible]:block" aria-hidden="true" />
    </article>
  )
}
