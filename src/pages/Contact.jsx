import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import ErrorMessage from '../components/common/ErrorMessage.jsx'
import Accordion from '../components/common/Accordion.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import SocialLinks from '../components/common/SocialLinks.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { Reveal } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { sendContactMessage } from '../services/api.js'
import { SITE, contactFaqs } from '../data/content.js'
import { PHOTOS } from '../data/images.js'
import { isValid, validateContact } from '../utils/validators.js'

const SUBJECTS = ['Membership question', 'Personal training', 'Free intro session', 'Corporate wellness', 'Other']
const EMPTY = { name: '', email: '', subject: '', message: '' }

/**
 * Contact — a controlled form that submits with an Axios POST request.
 *
 * Request lifecycle handled with a single `status` state:
 *   'idle' -> 'sending' -> 'success' | 'error'
 * The AbortController lives in a ref so a pending request is cancelled if
 * the user leaves the page.
 */
export default function Contact() {
  useDocumentTitle('Contact')
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [response, setResponse] = useState(null)
  const [requestError, setRequestError] = useState(null)
  const controllerRef = useRef(null)

  // Cancel any in-flight request when the component unmounts
  useEffect(() => () => controllerRef.current?.abort(), [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateContact(form)
    setErrors(found)
    if (!isValid(found)) {
      // Move focus to the first invalid field for keyboard / screen reader users
      document.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }

    controllerRef.current = new AbortController()
    setStatus('sending')
    setRequestError(null)
    try {
      const data = await sendContactMessage(form, { signal: controllerRef.current.signal })
      setResponse(data)
      setStatus('success')
      setForm(EMPTY)
      toast.success('Test request sent successfully.')
    } catch (err) {
      if (err.name === 'CanceledError') return
      setRequestError(err)
      setStatus('error')
    }
  }

  const details = [
    { icon: MapPin, label: 'Visit', value: SITE.address },
    { icon: Phone, label: 'Call', value: SITE.phone },
    { icon: Mail, label: 'Email', value: SITE.email },
  ]

  return (
    <>
      <PageHeader
        variant="split"
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Get in touch"
        title={['Talk to', 'the team.']}
        description="Questions about memberships, coaching or a free intro session? Send a message and a coach will point you in the right direction."
        image={PHOTOS.gymFloor}
        imageAlt="The IRONCORE training floor with racks and platforms"
      />

      <section className="bg-ink py-16 lg:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          {/* Form */}
          <div className="border border-line bg-coal p-6 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-4xl font-extrabold uppercase text-white">Send a message</h2>
              <DemoBadge>Test API · no email is sent</DemoBadge>
            </div>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div key="success" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-10" role="status">
                  <CheckCircle2 className="h-12 w-12 text-lime" aria-hidden="true" />
                  <p className="mt-6 font-display text-4xl font-extrabold uppercase leading-none text-white">Request received.</p>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                    Your message was sent as an Axios POST request to the public JSONPlaceholder test API, which responded with id{' '}
                    <code className="bg-surface px-1.5 py-0.5 font-mono text-lime">{response?.id}</code>. This is a demonstration only — no email was delivered and nobody will read the message.
                  </p>
                  <SecondaryButton className="mt-8" onClick={() => setStatus('idle')}>
                    Send another message
                  </SecondaryButton>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} noValidate className="mt-10 grid gap-5 sm:grid-cols-2">
                  <FormInput label="Full name" name="name" autoComplete="name" value={form.name} onChange={handleChange} error={errors.name} required />
                  <FormInput label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} required />
                  <FormInput
                    as="select"
                    label="Subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    required
                    className="sm:col-span-2"
                    options={[{ value: '', label: 'Choose a subject' }, ...SUBJECTS]}
                  />
                  <FormInput
                    as="textarea"
                    label="Message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    error={errors.message}
                    hint={`${form.message.trim().length} / 20 characters minimum`}
                    required
                    className="sm:col-span-2"
                  />
                  {status === 'error' && (
                    <div className="sm:col-span-2">
                      <ErrorMessage compact title="Message not sent" message={requestError?.friendlyMessage ?? requestError?.message} />
                    </div>
                  )}
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted">Fields marked * are required.</p>
                    <PrimaryButton type="submit" icon={Send} arrow={false} disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending…' : 'Send message'}
                    </PrimaryButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Details */}
          <aside className="grid gap-6 lg:col-span-5">
            <div className="border border-line bg-coal p-6 sm:p-10">
              <ul className="space-y-7">
                {details.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-lime text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="eyebrow text-muted">{label}</p>
                      <p className="mt-1 text-[15px] font-medium text-white">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-line pt-6 text-xs text-muted">Fictional address, phone number and email used for demonstration only.</p>
            </div>
            <div className="border border-line bg-coal p-6 sm:p-10">
              <h3 className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase text-white">
                <Clock className="h-5 w-5 text-lime" aria-hidden="true" /> Opening hours
              </h3>
              <dl className="mt-6 divide-y divide-line">
                {SITE.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-3">
                    <dt className="text-sm text-muted">{h.days}</dt>
                    <dd className="font-display text-lg font-bold tabular-nums text-white">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <SocialLinks className="mt-8" />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-bone py-20 text-dark lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={['Quick', 'answers.']} tone="light" description="Can't find what you're looking for? Send us a message above." />
          </div>
          <Reveal className="lg:col-span-8">
            <Accordion items={contactFaqs} tone="light" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
