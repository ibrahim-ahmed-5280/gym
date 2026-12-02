import SectionHeading from '../common/SectionHeading.jsx'
import SecondaryButton from '../common/SecondaryButton.jsx'
import ParallaxImage from '../animations/ParallaxImage.jsx'
import SmartImage from '../common/SmartImage.jsx'
import { Reveal, Stagger, StaggerItem } from '../animations/Reveal.jsx'
import { PHOTOS } from '../../data/images.js'
import { pad } from '../../utils/helpers.js'

const BENEFITS = [
  { title: 'Coaching on the floor', text: 'Certified coaches walk the floor every hour we are open.' },
  { title: 'Programs, not guesswork', text: 'Every member gets a structured plan from day one.' },
  { title: 'Built for serious training', text: 'Competition racks, calibrated plates, real platforms.' },
  { title: 'People who show up', text: 'A community that holds you to your word.' },
]

/** Section C — split-screen editorial brand introduction (light section) */
export default function BrandIntro() {
  return (
    <section className="on-light bg-bone py-24 text-dark lg:py-36" aria-labelledby="intro-heading">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Image composition */}
        <div className="relative lg:col-span-6">
          <ParallaxImage
            id={PHOTOS.gymDark}
            alt="The IRONCORE strength floor with racks and platforms under low light"
            aspect={4 / 5}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/5] w-full sm:w-[82%]"
          />
          <Reveal delay={0.2} className="absolute -bottom-10 right-0 w-[48%] border-[10px] border-bone bg-bone sm:-bottom-14 sm:w-[42%]">
            <div className="aspect-square overflow-hidden">
              <SmartImage id={PHOTOS.boxingPads} alt="Coach holding pads during a boxing session" aspect={1} sizes="(min-width: 1024px) 20vw, 45vw" className="h-full w-full" />
            </div>
          </Reveal>
          <span className="absolute left-0 top-6 bg-lime px-4 py-2 font-display text-lg font-extrabold uppercase text-ink">Est. 2015</span>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <div id="intro-heading">
            <SectionHeading tone="light" index="02" eyebrow="Who we are" title={['More than a gym.', 'A stronger community.']} size="md" />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-graphite">
              IRONCORE began in a converted foundry with six racks and a simple belief: training should have a purpose. A decade later we are a home for
              first-timers and national-level athletes alike — united by discipline, coached by experts, and driven by measurable progress.
            </p>
          </Reveal>
          <Stagger className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {BENEFITS.map((benefit, i) => (
              <StaggerItem key={benefit.title} className="border-t border-dark/15 pt-5">
                <p className="font-display text-sm font-bold text-graphite">{pad(i + 1)}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-none">{benefit.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite">{benefit.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12">
            <SecondaryButton to="/about" tone="light" arrow>
              Learn more
            </SecondaryButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
