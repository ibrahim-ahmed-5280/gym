import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'
import DemoBadge from '../common/DemoBadge.jsx'
import TestimonialCard from '../cards/TestimonialCard.jsx'
import { testimonials } from '../../data/content.js'
import { cn, pad } from '../../utils/helpers.js'

/**
 * Section J — testimonial carousel.
 * State: the current index + the slide direction (for the animation).
 * Accessible: real buttons, aria-live announcements, arrow-key support,
 * and no auto-rotation (users stay in control).
 */
export default function Testimonials() {
  const [[index, direction], setSlide] = useState([0, 1])
  const total = testimonials.length

  const go = (step) => setSlide(([i]) => [(i + step + total) % total, step])
  const goTo = (target) => setSlide(([i]) => [target, target > i ? 1 : -1])

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  const controlClass =
    'flex h-14 w-14 items-center justify-center border border-line text-white transition-colors duration-200 hover:border-lime hover:bg-lime hover:text-ink active:scale-95'

  return (
    <section className="bg-ink py-24 lg:py-36" aria-roledescription="carousel" aria-label="Member testimonials" onKeyDown={handleKeyDown}>
      <div className="container-x">
        <SectionHeading index="09" eyebrow="Member voices" title={['In their', 'own words.']}>
          <DemoBadge>Sample testimonials for demonstration</DemoBadge>
        </SectionHeading>

        <div className="relative mt-16 min-h-[460px] overflow-hidden border-t border-line pt-12 sm:min-h-[400px]" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={index}
              custom={direction}
              variants={{
                enter: (dir) => ({ opacity: 0, x: dir * 60 }),
                center: { opacity: 1, x: 0 },
                exit: (dir) => ({ opacity: 0, x: dir * -60 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
            >
              <TestimonialCard testimonial={testimonials[index]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6 border-t border-line pt-8">
          <div className="flex items-center gap-3">
            <p className="mr-4 font-display text-2xl font-bold tabular-nums text-white">
              {pad(index + 1)} <span className="text-muted">/ {pad(total)}</span>
            </p>
            <div className="hidden gap-2 sm:flex">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show testimonial ${i + 1}: ${t.name}`}
                  aria-current={i === index ? 'true' : undefined}
                  className="group flex h-8 items-center"
                >
                  <span className={cn('block h-[3px] transition-all duration-300', i === index ? 'w-12 bg-lime' : 'w-6 bg-white/25 group-hover:bg-white/60')} />
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} className={controlClass} aria-label="Previous testimonial">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className={controlClass} aria-label="Next testimonial">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
