import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

const formatValue = (n, prefix, suffix) => `${prefix}${Math.round(n).toLocaleString('en-US')}${suffix}`

/**
 * AnimatedCounter — counts from 0 to `value` when scrolled into view.
 *
 * Demonstrates useRef: we write the number straight into the DOM node
 * on every animation frame instead of calling setState 60 times a second
 * (which would re-render the component on every frame).
 * Screen readers get the final value immediately via a visually-hidden span.
 */
export default function AnimatedCounter({ value, duration = 1.8, suffix = '', prefix = '', className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return undefined
    if (reduceMotion) {
      node.textContent = formatValue(value, prefix, suffix)
      return undefined
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = formatValue(latest, prefix, suffix)
      },
    })
    return () => controls.stop() // cleanup if the component unmounts mid-animation
  }, [inView, value, duration, reduceMotion, prefix, suffix])

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {formatValue(0, prefix, suffix)}
      </span>
      <span className="sr-only">{formatValue(value, prefix, suffix)}</span>
    </span>
  )
}
