import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo.jsx'
import SocialLinks from '../common/SocialLinks.jsx'
import DemoBadge from '../common/DemoBadge.jsx'
import { NAV_LINKS, SITE, plans } from '../../data/content.js'
import { programs } from '../../data/programs.js'
import { isEmail } from '../../utils/validators.js'

/** One footer column — `title` (string) + `children` (the list) */
function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-muted">{title}</h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  )
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="text-[15px] text-white/80 transition-colors hover:text-lime">
        {children}
      </Link>
    </li>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubscribe(event) {
    event.preventDefault()
    if (!isEmail(email)) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setEmail('')
    toast.success('Subscribed! (Demo — no email will be sent.)')
  }

  return (
    <footer className="border-t border-line bg-ink pt-20">
      <div className="container-x">
        {/* Top: newsletter */}
        <div className="grid gap-12 border-b border-line pb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4 text-lime">The IRONCORE Letter</p>
            <h2 className="font-display-tight text-display-md font-extrabold text-white">
              Training notes. <span className="text-muted">No spam.</span>
            </h2>
          </div>
          <form onSubmit={handleSubscribe} noValidate className="w-full">
            <label htmlFor="newsletter-email" className="mb-3 block text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className="h-13 flex-1 border border-line bg-coal px-4 text-[15px] text-white outline-none transition-colors placeholder:text-muted/60 focus:border-lime"
              />
              <button
                type="submit"
                className="group inline-flex h-13 items-center justify-center gap-3 bg-lime px-6 font-display text-[15px] font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-lime-hover active:scale-[0.97]"
              >
                Subscribe
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
            {error && (
              <p id="newsletter-error" role="alert" className="mt-2 text-[13px] font-medium text-error">
                {error}
              </p>
            )}
          </form>
        </div>

        {/* Middle: columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="max-w-xs text-[15px] leading-relaxed text-muted">
              Premium strength training, expert coaching and a community that shows up. {SITE.slogan}
            </p>
            <SocialLinks />
          </div>

          <FooterColumn title="Navigate">
            {NAV_LINKS.map((link) => (
              <FooterLink key={link.to} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Programs">
            {programs.slice(0, 6).map((p) => (
              <FooterLink key={p.id} to={`/programs/${p.id}`}>
                {p.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Membership">
            {plans.map((plan) => (
              <FooterLink key={plan.id} to={`/membership?plan=${plan.id}`}>
                {plan.name} plan
              </FooterLink>
            ))}
            <FooterLink to="/booking">Book a session</FooterLink>
            <FooterLink to="/bmi-calculator">BMI calculator</FooterLink>
            <FooterLink to="/blog">Journal</FooterLink>
          </FooterColumn>

          <div>
            <h2 className="eyebrow mb-5 text-muted">Visit</h2>
            <ul className="flex flex-col gap-4 text-[15px] text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                {SITE.address}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                {SITE.phone}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                {SITE.email}
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {SITE.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <DemoBadge className="mt-5">Fictional details</DemoBadge>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="overflow-hidden border-t border-line" aria-hidden="true">
        <p className="container-x select-none font-display text-[26vw] font-extrabold uppercase leading-[0.78] tracking-[-0.02em] text-coal 2xl:text-[390px]">
          Ironcore
        </p>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} IRONCORE Fitness. A demonstration project — not a real business.</p>
          <ul className="flex gap-6">
            <li>
              <Link to="/legal/privacy" className="transition-colors hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/legal/terms" className="transition-colors hover:text-white">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/api-demo" className="transition-colors hover:text-white">
                API demo
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
