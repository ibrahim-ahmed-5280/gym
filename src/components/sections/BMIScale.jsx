import { motion } from 'motion/react'
import { BMI_CATEGORIES, bmiScalePosition } from '../../utils/bmi.js'
import { cn } from '../../utils/helpers.js'

/**
 * BMIScale — segmented SOLID colour scale (15 → 40) with a marker.
 * Category names are printed under each segment, so meaning never
 * depends on colour alone. Reused by the homepage preview and /bmi-calculator.
 */
const SEGMENTS = [
  { ...BMI_CATEGORIES[0], from: 15, to: 18.5 },
  { ...BMI_CATEGORIES[1], from: 18.5, to: 25 },
  { ...BMI_CATEGORIES[2], from: 25, to: 30 },
  { ...BMI_CATEGORIES[3], from: 30, to: 40 },
]

export default function BMIScale({ bmi, showLabels = true, className }) {
  const position = bmi ? bmiScalePosition(bmi) : null
  return (
    <div className={cn('w-full', className)}>
      <div className="relative pt-7">
        {position !== null && (
          <motion.div
            className="absolute top-0 -translate-x-1/2"
            initial={{ left: '0%', opacity: 0 }}
            animate={{ left: `${position}%`, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <span className="block bg-white px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-ink">{bmi}</span>
            <span className="mx-auto block h-0 w-0 border-x-[5px] border-t-[6px] border-x-transparent border-t-white" />
          </motion.div>
        )}
        <div className="flex h-3 w-full gap-[3px]">
          {SEGMENTS.map((s) => (
            <span key={s.id} style={{ flexGrow: s.to - s.from, backgroundColor: s.color }} className="block h-full" />
          ))}
        </div>
      </div>
      {showLabels && (
        <div className="mt-2 flex gap-[3px] text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
          {SEGMENTS.map((s) => (
            <span key={s.id} style={{ flexGrow: s.to - s.from, flexBasis: 0 }} className="min-w-0 truncate">
              {s.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
