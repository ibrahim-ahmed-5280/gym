import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import SmartImage from '../components/common/SmartImage.jsx'
import Modal from '../components/common/Modal.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import AnimatedCounter from '../components/animations/AnimatedCounter.jsx'
import { Reveal, Stagger, StaggerItem } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { achievements, facilities, gallery, milestones } from '../data/content.js'
import { PHOTOS } from '../data/images.js'
import { cn, pad } from '../utils/helpers.js'

const PILLARS = [
  { title: 'Train with purpose', text: 'Every session has a reason. Every program has an end goal. We never train just to be tired.' },
  { title: 'Measure everything', text: 'Strength, conditioning, habits — what gets measured gets better. Your progress is visible, always.' },
  { title: 'Community over ego', text: 'We celebrate effort over aesthetics. Beginners and champions share the same floor and the same respect.' },
]

/** Facilities explorer: choose a space to preview it (click, hover or keyboard) */
function FacilitiesExplorer() {
  const [activeId, setActiveId] = useState(facilities[0].id)
  const active = facilities.find((f) => f.id === activeId)

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[560px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={active.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SmartImage id={active.image} alt={`${active.name} at IRONCORE`} sizes="(min-width: 1024px) 55vw, 100vw" className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-0 left-0 z-10 max-w-md bg-ink p-6">
          <p className="font-display text-3xl font-extrabold uppercase text-white">{active.name}</p>
          <p className="mt-2 text-[15px] text-muted">{active.detail}</p>
        </div>
      </div>
      <ul className="lg:col-span-5">
        {facilities.map((facility, i) => {
          const isActive = facility.id === activeId
          return (
            <li key={facility.id} className="border-b border-line first:border-t">
              <button
                type="button"
                onClick={() => setActiveId(facility.id)}
                onMouseEnter={() => setActiveId(facility.id)}
                onFocus={() => setActiveId(facility.id)}
                aria-pressed={isActive}
                className="group flex w-full items-center gap-5 py-5 text-left"
              >
                <span className={cn('font-display text-sm font-bold tabular-nums', isActive ? 'text-lime' : 'text-muted')}>{pad(i + 1)}</span>
                <span className={cn('font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold uppercase leading-none transition-colors duration-200', isActive ? 'text-white' : 'text-white/35 group-hover:text-white/70')}>
                  {facility.name}
                </span>
                <ArrowRight className={cn('ml-auto h-5 w-5 transition-all duration-300', isActive ? 'translate-x-0 text-lime opacity-100' : '-translate-x-2 opacity-0')} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Masonry gallery + accessible lightbox modal */
function Gallery() {
  const [openIndex, setOpenIndex] = useState(null)
  const current = openIndex !== null ? gallery[openIndex] : null
  const step = (dir) => setOpenIndex((i) => (i + dir + gallery.length) % gallery.length)

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {gallery.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className={cn('group relative block w-full overflow-hidden bg-surface', i % 3 === 0 ? 'aspect-[4/5]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]')}
              aria-label={`Open photo: ${item.alt}`}
            >
              <SmartImage id={item.image} alt={item.alt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-ink/80 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Modal open={current !== null} onClose={() => setOpenIndex(null)} title={current ? `Photo ${openIndex + 1} of ${gallery.length}` : ''} size="xl">
        {current && (
          <div>
            <div className="aspect-[16/10] overflow-hidden bg-surface">
              <SmartImage id={current.image} alt={current.alt} sizes="90vw" className="h-full w-full" />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-sm text-muted">{current.alt}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="flex h-11 w-11 items-center justify-center border border-line hover:border-white" aria-label="Previous photo">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => step(1)} className="flex h-11 w-11 items-center justify-center border border-line hover:border-white" aria-label="Next photo">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

export default function About() {
  useDocumentTitle('About')

  return (
    <>
      <PageHeader
        variant="split"
        crumbs={[{ label: 'About' }]}
        eyebrow="About IRONCORE"
        title={['Built different', 'since 2015.']}
        description="From a six-rack foundry to a 2,000 m² performance club. This is the story of a gym that refused to be ordinary."
        image={PHOTOS.gymWide}
        imageAlt="Wide view of the IRONCORE training floor"
      >
        <div className="flex flex-wrap gap-3">
          <PrimaryButton to="/membership">Become a member</PrimaryButton>
          <SecondaryButton to="/contact">Visit us</SecondaryButton>
        </div>
      </PageHeader>

      {/* Story + timeline */}
      <section className="bg-ink py-24 lg:py-32" aria-labelledby="story-heading">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div id="story-heading">
              <SectionHeading index="01" eyebrow="Our story" title={['Forged in', 'a foundry.']} size="md" />
            </div>
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-muted">
                IRONCORE was founded by three coaches who were tired of gyms built around mirrors and marketing. They wanted a place built around
                coaching, community and progress you can measure. Ten years later, that is still the only thing we sell.
              </p>
            </Reveal>
          </div>
          <ol className="relative border-l border-line lg:col-span-6 lg:col-start-7">
            {milestones.map((m) => (
              <Reveal as="li" key={m.year} className="relative pb-14 pl-10 last:pb-0">
                <span className="absolute -left-[5px] top-3 h-[9px] w-[9px] bg-lime" aria-hidden="true" />
                <p className="font-display text-6xl font-extrabold leading-none text-white/15">{m.year}</p>
                <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-white">{m.title}</h3>
                <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="on-light bg-bone py-24 text-dark lg:py-32" aria-label="Mission and vision">
        <div className="container-x grid gap-px bg-line-light md:grid-cols-2">
          {[
            { label: 'Mission', text: 'To make expert coaching accessible to everyone willing to do the work.' },
            { label: 'Vision', text: 'A city where strength, health and confidence are built in community — not sold in a bottle.' },
          ].map((block) => (
            <Reveal key={block.label} className="bg-bone p-8 sm:p-12 lg:p-16">
              <p className="eyebrow flex items-center gap-3">
                <span className="inline-block h-2 w-2 bg-dark" aria-hidden="true" />
                {block.label}
              </p>
              <p className="mt-8 font-display text-[clamp(2rem,3.6vw,3.4rem)] font-bold uppercase leading-[1]">{block.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-coal py-24 lg:py-32" aria-label="Facilities">
        <div className="container-x">
          <SectionHeading index="02" eyebrow="Facilities" title={['Six spaces.', 'One standard.']} description="Every zone is designed around how athletes actually train." className="mb-14" />
          <FacilitiesExplorer />
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ink py-24 lg:py-32" aria-label="Gym philosophy">
        <div className="container-x">
          <SectionHeading index="03" eyebrow="Philosophy" title={['What we', 'believe.']} />
          <Stagger className="mt-16 grid gap-px bg-line md:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <StaggerItem key={pillar.title} className="bg-ink p-8 lg:p-10">
                <p className="font-display text-[6rem] font-extrabold leading-none text-lime">{pad(i + 1)}</p>
                <h3 className="mt-6 font-display text-3xl font-extrabold uppercase text-white">{pillar.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{pillar.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Community & achievements */}
      <section className="on-light bg-bone py-24 text-dark lg:py-32" aria-label="Community and achievements">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading tone="light" index="04" eyebrow="Community" title={['Stronger', 'together.']} size="md" />
            <dl className="mt-12 grid grid-cols-2 gap-8">
              {[
                { value: 2500, suffix: '+', label: 'Active members' },
                { value: 120, suffix: '', label: 'Events per year' },
                { value: 18, suffix: 'K', label: 'Coached sessions / yr' },
                { value: 40, suffix: '+', label: 'Local school athletes' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse border-t border-dark/15 pt-4">
                  <dt className="mt-2 text-sm font-medium text-graphite">{stat.label}</dt>
                  <dd className="font-display text-6xl font-extrabold leading-none">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
            <DemoBadge tone="light" className="mt-8">
              Illustrative demo figures
            </DemoBadge>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="eyebrow mb-6 text-graphite">Achievements</h3>
            <ul className="border-t border-dark/15">
              {achievements.map((a) => (
                <Reveal as="li" key={a.title} className="grid grid-cols-[4rem_1fr] items-baseline gap-4 border-b border-dark/15 py-6 sm:grid-cols-[5rem_1fr_auto]">
                  <span className="font-display text-xl font-bold text-graphite">{a.year}</span>
                  <span className="font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl">{a.title}</span>
                  <span className="col-start-2 text-sm text-graphite sm:col-start-auto sm:text-right">{a.org}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ink py-24 lg:py-32" aria-label="Photo gallery">
        <div className="container-x">
          <SectionHeading index="05" eyebrow="Gallery" title={['Inside', 'IRONCORE.']} className="mb-14" />
          <Gallery />
        </div>
      </section>
    </>
  )
}
