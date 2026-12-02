import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import SmartImage from '../common/SmartImage.jsx'
import { cn } from '../../utils/helpers.js'

/**
 * ParallaxImage — the photo drifts slightly slower than the page scroll.
 * The image is scaled up a little so the movement never reveals an edge.
 * `strength` is the drift in percent (keep it subtle: 6–12).
 */
export default function ParallaxImage({ id, alt, className, imgClassName, strength = 8, sizes, priority = false, aspect }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={ref} className={cn('relative overflow-hidden bg-surface', className)}>
      <motion.div style={{ y, scale: 1 + strength / 50 }} className="absolute inset-0">
        <SmartImage id={id} alt={alt} sizes={sizes} priority={priority} aspect={aspect} className={cn('h-full w-full', imgClassName)} />
      </motion.div>
    </div>
  )
}
