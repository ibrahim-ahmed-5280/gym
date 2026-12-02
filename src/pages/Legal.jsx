import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/sections/PageHeader.jsx'
import NotFound from './NotFound.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { SITE } from '../data/content.js'

/**
 * Legal — one dynamic route (/legal/:doc) renders both documents from data.
 * Placeholder policies written for a DEMO website, not legal advice.
 */
const DOCS = {
  privacy: {
    title: 'Privacy policy',
    heading: ['Privacy', 'policy.'],
    updated: '2026-11-01',
    sections: [
      ['What this demo stores', 'This website runs entirely in your browser. When you create a demo account we keep only your name and email in LocalStorage on this device, together with your saved workouts, bookings, goals and preferences. Passwords are validated and then discarded — they are never stored.'],
      ['What is sent over the network', 'The contact form, newsletter field and API demo send requests to JSONPlaceholder, a public test API. It returns fake responses and does not store what you send. Images are loaded from the Unsplash CDN, which may log standard request information such as your IP address.'],
      ['Cookies and tracking', 'This demo sets no cookies and uses no analytics or advertising trackers.'],
      ['Deleting your data', 'Log out and clear this site’s storage in your browser settings to remove everything the demo saved. Nothing is kept anywhere else.'],
      ['Contact', `Questions about this policy can be sent through the contact page. The address ${SITE.email} is fictional.`],
    ],
  },
  terms: {
    title: 'Terms of use',
    heading: ['Terms', 'of use.'],
    updated: '2026-11-01',
    sections: [
      ['A demonstration website', 'IRONCORE FITNESS is a fictional gym created to demonstrate a React front end. No memberships are sold, no payments are taken and no coaching sessions are actually booked.'],
      ['Health information', 'Articles, programs, exercise instructions and the BMI calculator are general educational content. They are not medical advice. Speak to a qualified professional before starting a new training program.'],
      ['Content and imagery', 'Photography is provided under the Unsplash License. Statistics, testimonials and transformation stories are illustrative samples, labelled as such.'],
      ['Changes', 'These placeholder terms may change as the demo evolves.'],
    ],
  },
}

export default function Legal() {
  const { doc } = useParams()
  const page = DOCS[doc]
  useDocumentTitle(page ? page.title : null)

  if (!page) return <NotFound />

  return (
    <>
      <PageHeader crumbs={[{ label: page.title }]} eyebrow={`Last updated ${page.updated}`} title={page.heading} />
      <section className="bg-bone py-16 text-dark lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="Legal documents" className="lg:col-span-3">
            <ul className="flex gap-6 lg:flex-col lg:gap-3">
              {Object.entries(DOCS).map(([key, d]) => (
                <li key={key}>
                  <Link
                    to={`/legal/${key}`}
                    aria-current={key === doc ? 'page' : undefined}
                    className={`on-light font-display text-xl font-bold uppercase ${key === doc ? 'text-dark underline decoration-4 underline-offset-8' : 'text-graphite hover:text-dark'}`}
                  >
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-3xl lg:col-span-8">
            <p className="border-l-4 border-dark bg-white px-5 py-4 text-sm font-medium text-dark">
              Placeholder document for a demonstration website — not legal advice.
            </p>
            {page.sections.map(([heading, body], i) => (
              <section key={heading} className="mt-12">
                <h2 className="font-display text-3xl font-extrabold uppercase text-dark">
                  <span className="mr-3 text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  {heading}
                </h2>
                <p className="mt-4 text-[17px] leading-[1.75] text-dark/85">{body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
