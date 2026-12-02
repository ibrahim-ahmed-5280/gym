import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionHeading from '../common/SectionHeading.jsx'
import Tabs from '../common/Tabs.jsx'
import SmartImage from '../common/SmartImage.jsx'
import DemoBadge from '../common/DemoBadge.jsx'
import { stories } from '../../data/content.js'

/** Before/after comparison bar — values are always printed as text too */
function MetricComparison({ metric, weeks }) {
  const max = Math.max(metric.before, metric.after)
  const improved = metric.lowerIsBetter ? metric.after < metric.before : metric.after > metric.before
  const change = Math.round(((metric.after - metric.before) / metric.before) * 100)

  return (
    <div className="border-t border-dark/15 pt-5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-xl font-bold uppercase">{metric.label}</p>
        <p className="text-sm font-semibold text-graphite">
          {change > 0 ? '+' : ''}
          {change}% {improved ? '· improved' : ''}
        </p>
      </div>
      <div className="mt-4 space-y-2">
        {[
          { label: 'Week 1', value: metric.before, bar: 'bg-dark/25' },
          { label: `Week ${weeks}`, value: metric.after, bar: 'bg-dark' },
        ].map((row) => (
          <div key={row.label} className="grid grid-cols-[4.5rem_1fr_4.5rem] items-center gap-3 text-sm">
            <span className="text-graphite">{row.label}</span>
            <span className="h-3 bg-dark/5">
              <motion.span
                className={`block h-full ${row.bar}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${(row.value / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums">
              {row.value}
              {metric.unit && ` ${metric.unit}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Section I — illustrative transformation stories with an accessible tabbed comparison */
export default function TransformationStories() {
  const [activeId, setActiveId] = useState(stories[0].id)
  const story = stories.find((s) => s.id === activeId)

  return (
    <section className="on-light bg-bone py-24 text-dark lg:py-36" aria-label="Transformation stories">
      <div className="container-x">
        <SectionHeading tone="light" index="08" eyebrow="Transformation stories" title={['Real effort.', 'Visible change.']}>
          <DemoBadge tone="light">Illustrative stories · fictional members · not verified results</DemoBadge>
        </SectionHeading>

        <Tabs
          tone="light"
          label="Transformation stories"
          className="mt-14"
          tabs={stories.map((s) => ({ id: s.id, label: s.name }))}
          value={activeId}
          onChange={setActiveId}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-dark lg:col-span-5">
                <SmartImage id={story.image} alt={`${story.name} training during the ${story.program} program`} aspect={4 / 5} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full" />
                <span className="absolute left-0 top-0 bg-lime px-4 py-2 font-display text-lg font-extrabold uppercase text-ink">
                  {story.weeks} weeks
                </span>
              </div>
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="eyebrow text-graphite">{story.program}</p>
                <blockquote className="mt-4 font-display text-[clamp(2rem,3.6vw,3.4rem)] font-bold uppercase leading-[0.98]">“{story.quote}”</blockquote>
                <p className="mt-4 font-semibold">— {story.name}</p>
                <div className="mt-10 space-y-6">
                  {story.metrics.map((metric) => (
                    <MetricComparison key={metric.label} metric={metric} weeks={story.weeks} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </div>
    </section>
  )
}
