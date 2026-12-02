import PrimaryButton from '../common/PrimaryButton.jsx'
import SecondaryButton from '../common/SecondaryButton.jsx'
import ParallaxImage from '../animations/ParallaxImage.jsx'
import { Reveal, SplitHeadline } from '../animations/Reveal.jsx'
import { PHOTOS } from '../../data/images.js'

/** Section L — the final call to action over cinematic photography */
export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-ink" aria-labelledby="cta-heading">
      <div className="absolute inset-0 -z-10">
        <ParallaxImage id={PHOTOS.ctaAthlete} alt="" strength={10} className="h-full w-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/70" aria-hidden="true" />
      <div className="container-x flex min-h-[80svh] flex-col justify-center py-28">
        <Reveal y={12}>
          <p className="eyebrow mb-6 flex items-center gap-3 text-lime">
            <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" /> 11 — Your move
          </p>
        </Reveal>
        <div id="cta-heading">
          <SplitHeadline lines={['Your next level', 'starts here.']} className="font-display-tight text-display-xl font-extrabold text-white" />
        </div>
        <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton to="/membership" size="lg">
            Join IRONCORE
          </PrimaryButton>
          <SecondaryButton to="/booking" size="lg">
            Book a free intro
          </SecondaryButton>
        </Reveal>
      </div>
    </section>
  )
}
