import { motion } from 'motion/react'

/**
 * Scroll-reveal animation primitives built with Motion for React.
 *
 * <Reveal>              fade + rise once when the element enters the viewport
 * <Stagger> / <StaggerItem>  reveal a list of children one after another
 *
 * `viewport={{ once: true }}` means each element animates only the first
 * time it appears — no distracting re-animation while scrolling back up.
 * Only opacity + transform are animated (GPU friendly, no layout shift).
 */

const EASE = [0.16, 1, 0.3, 1]

export function Reveal({ children, as = 'div', delay = 0, y = 28, duration = 0.6, className, amount = 0.25, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Component>
  )
}

const containerVariants = {
  hidden: {},
  show: (stagger = 0.08) => ({ transition: { staggerChildren: stagger } }),
}

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

export function Stagger({ children, as = 'div', stagger = 0.08, className, amount = 0.15, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      variants={containerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Component>
  )
}

export function StaggerItem({ children, as = 'div', className, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component className={className} variants={itemVariants} {...rest}>
      {children}
    </Component>
  )
}

/**
 * Headline that reveals line by line (each line slides up from a mask).
 * `lines` is an array of strings or nodes.
 */
export function SplitHeadline({ lines, as = 'h2', className, lineClassName, delay = 0, animateOnMount = false }) {
  const Tag = as
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.4 } }
  return (
    <Tag className={className}>
      <motion.span className="block" initial="hidden" {...trigger} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <motion.span
              className={`block ${lineClassName ?? ''}`}
              variants={{ hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 0.75, ease: EASE } } }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
