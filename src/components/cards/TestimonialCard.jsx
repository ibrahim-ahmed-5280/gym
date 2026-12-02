import SmartImage from '../common/SmartImage.jsx'

/**
 * TestimonialCard — one slide of the testimonial carousel.
 * Props: testimonial (object) with name, role, image and quote.
 */
export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
      <blockquote>
        <span className="block font-display text-[7rem] font-extrabold leading-[0.6] text-lime" aria-hidden="true">
          &ldquo;
        </span>
        <p className="mt-4 max-w-4xl font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold uppercase leading-[1.02] text-white">
          {testimonial.quote}
        </p>
      </blockquote>
      <figcaption className="flex items-center gap-5 md:flex-col md:items-start">
        <div className="h-20 w-20 shrink-0 overflow-hidden bg-surface md:h-28 md:w-28">
          <SmartImage id={testimonial.image} alt={`Portrait of ${testimonial.name}`} aspect={1} sizes="112px" widths={[160, 240]} className="h-full w-full grayscale" />
        </div>
        <div>
          <p className="font-display text-2xl font-bold uppercase text-white">{testimonial.name}</p>
          <p className="text-sm text-muted">{testimonial.role}</p>
        </div>
      </figcaption>
    </figure>
  )
}
