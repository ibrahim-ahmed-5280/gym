import { Link, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import SmartImage from '../components/common/SmartImage.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { PHOTOS } from '../data/images.js'

const SUGGESTIONS = [
  { to: '/programs', label: 'Programs' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/membership', label: 'Membership' },
  { to: '/workouts', label: 'Workout library' },
]

/** Custom 404 — rendered by the catch-all "*" route */
export default function NotFound() {
  useDocumentTitle('Page not found')
  const { pathname } = useLocation()

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-ink pb-20 pt-32">
      <div className="absolute inset-0" aria-hidden="true">
        <SmartImage id={PHOTOS.barbellPlates} alt="" sizes="100vw" className="h-full w-full opacity-30 grayscale" />
        <div className="absolute inset-0 bg-ink/70" />
      </div>
      <div className="container-x relative">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(8rem,30vw,22rem)] font-extrabold leading-[0.75] tracking-tight text-lime"
          aria-hidden="true"
        >
          404
        </motion.p>
        <h1 className="mt-8 font-display-tight text-display-lg font-extrabold text-white">Missed the rep.</h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
          We couldn&apos;t find <code className="break-all bg-surface px-1.5 py-0.5 font-mono text-sm text-white">{pathname}</code>. Reset your grip and try one of these instead.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PrimaryButton to="/">Back to home</PrimaryButton>
          <SecondaryButton to="/contact">Contact us</SecondaryButton>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8">
          {SUGGESTIONS.map((s) => (
            <li key={s.to}>
              <Link to={s.to} className="font-display text-lg font-bold uppercase tracking-wide text-white/75 transition-colors hover:text-lime">
                {s.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
