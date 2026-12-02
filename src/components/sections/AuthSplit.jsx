import { motion } from 'motion/react'
import SmartImage from '../common/SmartImage.jsx'

/**
 * AuthSplit — split-screen shell shared by Login and Register.
 * Composition via props: the photo side receives `image`, `headline` and
 * `caption`; the form itself is passed as `children`.
 */
export default function AuthSplit({ image, imageAlt, headline, caption, children }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <SmartImage id={image} alt={imageAlt} priority sizes="50vw" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 p-12 xl:p-16">
          <p className="font-display-tight text-display-lg font-extrabold text-white">
            {headline.map((line, i) => (
              <span key={line} className={i === headline.length - 1 ? 'block text-lime' : 'block'}>
                {line}
              </span>
            ))}
          </p>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/75">{caption}</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 pb-16 pt-28 sm:px-10 lg:pt-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-[440px]">
          {children}
        </motion.div>
      </div>
    </div>
  )
}
