import { motion } from 'motion/react'

/**
 * PageTransition — wraps every routed page.
 * Used together with <AnimatePresence mode="wait"> in MainLayout:
 * the old page fades out quickly, then the new page fades/rises in.
 * Timings follow the design spec (page transitions 250–400ms).
 */
const variants = {
  initial: { opacity: 0, y: 14 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } },
}

export default function PageTransition({ children }) {
  return (
    <motion.div variants={variants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  )
}
