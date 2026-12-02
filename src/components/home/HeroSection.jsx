import { motion } from 'motion/react'
import SmartImage from '../common/SmartImage.jsx'
import PrimaryButton from '../common/PrimaryButton.jsx'
import SecondaryButton from '../common/SecondaryButton.jsx'
import { SplitHeadline } from '../animations/Reveal.jsx'
import { BrandMark } from '../layout/Logo.jsx'
import { PHOTOS } from '../../data/images.js'

const EASE = [0.16, 1, 0.3, 1]

/** Rotating circular text badge (SVG textPath) */
function RotatingBadge() {
  return (
    <div className="relative h-36 w-36" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-white font-display text-[11.5px] font-bold uppercase tracking-[0.32em]">
          <textPath href="#badge-circle">Built different · Since 2015 · </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <BrandMark className="h-10 w-10" />
      </span>
    </div>
  )
}

/** Small "fade up" helper for hero elements that animate on page load */
function Rise({ delay, children, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

/**
 * HeroSection — Section A of the homepage.
 * Asymmetric composition: the photograph owns the right 62% on desktop,
 * the oversized headline overlaps it, and supporting content sits on a grid.
 * Overlays are SOLID semi-transparent black — never gradients.
 */
export default function HeroSection() {
  const spotsLeft = 38
  const spotsTotal = 120
  const filled = Math.round(((spotsTotal - spotsLeft) / spotsTotal) * 100)

  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[72px]" aria-labelledby="hero-title">
      {/* Photography */}
      <motion.div
        className="absolute inset-0 -z-10 lg:left-[38%]"
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <SmartImage
          id={PHOTOS.heroAthlete}
          alt="Athlete gripping a loaded barbell before a heavy deadlift in a dark gym"
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          widths={[640, 960, 1280, 1920]}
          position="50% 40%"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-ink/65 lg:bg-ink/30" />
      </motion.div>
      {/* Solid panel behind the text column on desktop (keeps contrast high) */}
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-[38%] border-r border-line bg-ink lg:block" aria-hidden="true" />

      <div className="container-x flex min-h-[calc(100svh-72px)] flex-col justify-between gap-12 pb-10 pt-8 lg:pb-12">
        {/* Top row */}
        <Rise delay={0.2} className="flex items-center justify-between gap-6">
          <p className="eyebrow flex items-center gap-3 text-white">
            <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" />
            Ironcore Fitness <span className="hidden text-muted sm:inline">· Strength &amp; Conditioning Club</span>
          </p>
          <p className="eyebrow hidden text-white/70 md:block">Est. 2015 — Metro City</p>
        </Rise>

        {/* Headline */}
        <div>
          <SplitHeadline
            as="h1"
            animateOnMount
            delay={0.35}
            className="font-display-tight font-extrabold text-white [font-size:clamp(3.1rem,10.2vw,10rem)]"
            lines={[
              <span key="l1" id="hero-title">Build your body.</span>,
              <span key="l2">
                Forge your <span className="text-lime">mind.</span>
              </span>,
            ]}
          />
        </div>

        {/* Bottom grid */}
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-6">
          <Rise delay={0.85} className="lg:col-span-5 xl:col-span-4">
            <p className="max-w-md text-[17px] leading-relaxed text-white/85">
              Transform your strength, elevate your performance, and become the strongest version of yourself.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton to="/membership" size="lg">
                Start your journey
              </PrimaryButton>
              <SecondaryButton to="/programs" size="lg">
                Explore programs
              </SecondaryButton>
            </div>
          </Rise>

          <Rise delay={1} className="lg:col-span-4 lg:col-start-7 xl:col-span-3 xl:col-start-8">
            <div className="border border-white/15 bg-ink/85 p-5">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-muted">Winter intake</p>
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  <span className="h-2 w-2 animate-pulse-dot bg-lime" aria-hidden="true" /> Open
                </p>
              </div>
              <p className="mt-4 font-display text-4xl font-extrabold uppercase leading-none text-white">
                {spotsLeft} <span className="text-xl text-muted">/ {spotsTotal} spots left</span>
              </p>
              <div className="mt-4 h-1.5 w-full bg-surface" role="progressbar" aria-valuenow={filled} aria-valuemin={0} aria-valuemax={100} aria-label="Membership spots taken">
                <motion.div
                  className="h-full bg-lime"
                  initial={{ width: 0 }}
                  animate={{ width: `${filled}%` }}
                  transition={{ duration: 1.4, delay: 1.2, ease: EASE }}
                />
              </div>
              <p className="mt-3 text-[11px] text-muted">Illustrative demo indicator</p>
            </div>
          </Rise>

          <Rise delay={1.1} className="hidden justify-end lg:col-span-2 lg:col-start-11 lg:flex">
            <RotatingBadge />
          </Rise>
        </div>
      </div>
    </section>
  )
}
