import { BadgeCheck, CalendarRange, Crosshair, Users } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'
import SmartImage from '../common/SmartImage.jsx'
import { Stagger, StaggerItem } from '../animations/Reveal.jsx'
import { PHOTOS } from '../../data/images.js'
import { cn } from '../../utils/helpers.js'

/** A text tile — `children` lets each tile add its own extra content */
function FeatureTile({ icon: Icon, title, text, accent = false, className, children }) {
  return (
    <div
      className={cn(
        'group flex h-full flex-col justify-between border p-7 transition-colors duration-300',
        accent ? 'border-lime bg-lime text-ink' : 'border-line bg-ink text-white hover:border-white/40',
        className,
      )}
    >
      <span className={cn('flex h-12 w-12 items-center justify-center', accent ? 'bg-ink text-lime' : 'bg-surface text-lime')}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="mt-10">
        <h3 className="font-display text-3xl font-extrabold uppercase leading-none">{title}</h3>
        <p className={cn('mt-3 text-[15px] leading-relaxed', accent ? 'text-ink/75' : 'text-muted')}>{text}</p>
        {children}
      </div>
    </div>
  )
}

/** An image tile with a caption */
function ImageTile({ id, title, text, alt, className }) {
  return (
    <div className={cn('group relative h-full min-h-[300px] overflow-hidden border border-line bg-surface', className)}>
      <SmartImage id={id} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]" />
      <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-7">
        <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-white sm:text-4xl">{title}</h3>
        <p className="mt-2 max-w-sm text-[15px] text-white/85">{text}</p>
      </div>
    </div>
  )
}

/** Section F — "Why choose IRONCORE" bento grid mixing photos and text tiles */
export default function WhyChoose() {
  return (
    <section className="bg-coal py-24 lg:py-36" aria-label="Why choose IRONCORE">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Why IRONCORE"
          title={['Everything you need.', 'Nothing you don’t.']}
          description="Six reasons members stay for years — not weeks."
        />

        <Stagger className="mt-16 grid auto-rows-[minmax(280px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="md:col-span-2 lg:row-span-2">
            <ImageTile
              id={PHOTOS.squatRackDark}
              alt="Row of competition squat racks with loaded barbells"
              title="Professional equipment"
              text="Competition racks, calibrated plates, deadlift platforms and a full dumbbell range to 60 kg."
            />
          </StaggerItem>
          <StaggerItem>
            <FeatureTile icon={BadgeCheck} title="Certified trainers" text="Every coach holds a recognised certification and completes annual education." />
          </StaggerItem>
          <StaggerItem>
            <FeatureTile icon={Crosshair} accent title="Personalized training" text="Programs adjusted to your goals, schedule and training history." />
          </StaggerItem>
          <StaggerItem>
            <FeatureTile icon={CalendarRange} title="Flexible membership" text="Monthly or yearly plans. Freeze anytime for travel, injury or life." />
          </StaggerItem>
          <StaggerItem>
            <ImageTile id={PHOTOS.gymBright} alt="Bright conditioning zone with turf track" title="Modern facilities" text="Turf track, recovery zone, boxing studio." />
          </StaggerItem>
          <StaggerItem className="md:col-span-2 lg:col-span-4">
            <div className="flex h-full flex-col justify-between gap-10 border border-line bg-ink p-7 transition-colors duration-300 hover:border-white/40 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <span className="flex h-12 w-12 items-center justify-center bg-surface text-lime">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-10 font-display text-3xl font-extrabold uppercase leading-none text-white">Supportive community</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  Team challenges, open-gym Saturdays, charity lifts and coaches who know your name. You will never train alone here.
                </p>
              </div>
              <div>
                <dl className="flex gap-10 sm:gap-16">
                  <div className="flex flex-col-reverse">
                    <dt className="eyebrow mt-3 text-muted">Members</dt>
                    <dd className="font-display text-6xl font-extrabold leading-none text-white lg:text-8xl">2.5K</dd>
                  </div>
                  <div className="flex flex-col-reverse">
                    <dt className="eyebrow mt-3 text-muted">Events / year</dt>
                    <dd className="font-display text-6xl font-extrabold leading-none text-lime lg:text-8xl">120</dd>
                  </div>
                </dl>
                <p className="mt-4 text-[11px] text-muted">Illustrative demo figures</p>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
