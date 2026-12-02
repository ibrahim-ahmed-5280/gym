import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Layers, Repeat } from 'lucide-react'
import SmartImage from '../common/SmartImage.jsx'
import { cn, pad } from '../../utils/helpers.js'

/** Difficulty shown as text + 3 bars (never colour alone) */
export function DifficultyMeter({ level, tone = 'dark' }) {
  const value = { Beginner: 1, Intermediate: 2, Advanced: 3 }[level] ?? 1
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        {[1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={cn('w-[4px]', bar === 1 ? 'h-2' : bar === 2 ? 'h-3' : 'h-4', bar <= value ? 'bg-lime' : tone === 'light' ? 'bg-dark/20' : 'bg-white/25')}
          />
        ))}
      </span>
      <span>{level}</span>
    </span>
  )
}

/**
 * ProgramCard — reusable across Home, Programs and Program Details.
 *
 * Props:
 *   program  (object)  one item from data/programs.js
 *   index    (number)  position, rendered as an editorial "01"
 *   variant  (string)  'overlay' (image-led, used on Home) | 'grid' (default)
 *   priority (boolean) eager-load the image
 */
export default function ProgramCard({ program, index = 0, variant = 'grid', priority = false, className }) {
  const to = `/programs/${program.id}`

  if (variant === 'overlay') {
    return (
      <article className={cn('group relative h-full min-h-[420px] overflow-hidden border border-line bg-surface transition-colors duration-300 hover:border-lime', className)}>
        <SmartImage
          id={program.image}
          alt={`${program.title} training at IRONCORE`}
          sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
          priority={priority}
          className="absolute inset-0 h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/55 transition-colors duration-500 group-hover:bg-ink/40" aria-hidden="true" />

        <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="font-display text-6xl font-extrabold leading-none text-white/90 sm:text-7xl">{pad(index + 1)}</span>
            <span className="border border-white/30 bg-ink/50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              <DifficultyMeter level={program.difficulty} />
            </span>
          </div>

          <div className="max-w-md">
            <p className="eyebrow mb-3 text-lime">{program.category}</p>
            <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.92] text-white sm:text-5xl">
              <Link to={to} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                {program.title}
              </Link>
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">{program.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-display text-[15px] font-bold uppercase tracking-[0.08em] text-white">
              View program
              <span className="flex h-8 w-8 items-center justify-center bg-lime text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          </div>
        </div>
        {/* Visible focus ring for the stretched link */}
        <span className="pointer-events-none absolute inset-0 hidden border-2 border-lime group-has-[a:focus-visible]:block" aria-hidden="true" />
      </article>
    )
  }

  return (
    <article className={cn('group relative flex h-full flex-col overflow-hidden border border-line bg-coal transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-white/40', className)}>
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <SmartImage
          id={program.image}
          alt={`${program.title} program`}
          aspect={4 / 3}
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          priority={priority}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/20" aria-hidden="true" />
        <span className="absolute left-4 top-4 bg-ink px-2.5 py-1 font-display text-sm font-bold tracking-wider text-white">{pad(index + 1)}</span>
        <span className="absolute right-4 top-4 bg-lime px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">{program.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-medium uppercase tracking-[0.1em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" /> {program.weeks} weeks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Repeat className="h-3.5 w-3.5" aria-hidden="true" /> {program.sessionsPerWeek}× / week
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {program.sessionLength} min
          </span>
        </div>
        <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] text-white">
          <Link to={to} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {program.title}
          </Link>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{program.description}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/80">
          <DifficultyMeter level={program.difficulty} />
          <span className="inline-flex items-center gap-1.5 text-white">
            Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
      <span className="pointer-events-none absolute inset-0 hidden border-2 border-lime group-has-[a:focus-visible]:block" aria-hidden="true" />
    </article>
  )
}
