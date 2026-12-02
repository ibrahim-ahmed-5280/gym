import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

/**
 * Section E — oversized motivational typography on solid lime.
 * The two lines drift in opposite directions as you scroll (useScroll +
 * useTransform). With reduced motion enabled, MotionConfig disables it.
 */
export default function MotivationBand() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const xLeft = useTransform(scrollYProgress, [0, 1], ['4%', '-18%'])
  const xRight = useTransform(scrollYProgress, [0, 1], ['-22%', '2%'])

  return (
    <section ref={ref} className="on-light overflow-hidden bg-lime py-20 text-ink lg:py-28" aria-labelledby="manifesto-heading">
      <div className="container-x mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <p className="eyebrow flex items-center gap-3">
          <span className="inline-block h-2 w-2 bg-ink" aria-hidden="true" /> 04 — Manifesto
        </p>
        <p className="max-w-sm text-[15px] font-medium leading-relaxed text-ink/80">
          We do not sell shortcuts. We build habits, strength and character — one rep at a time.
        </p>
      </div>
      <h2 id="manifesto-heading" className="font-display-tight select-none text-[clamp(4.2rem,15vw,15rem)] font-extrabold">
        <motion.span style={{ x: xLeft }} className="block whitespace-nowrap">
          Discipline today.
        </motion.span>
        <motion.span style={{ x: xRight }} className="text-outline block whitespace-nowrap">
          Strength tomorrow.
        </motion.span>
      </h2>
    </section>
  )
}
