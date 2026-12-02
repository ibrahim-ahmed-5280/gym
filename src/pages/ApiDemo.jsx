import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { Ban, Database, FlaskConical, Play, RefreshCw, Send, ServerCrash, Users } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import SearchInput from '../components/forms/SearchInput.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import ErrorMessage from '../components/common/ErrorMessage.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import SkeletonCard from '../components/common/SkeletonCard.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useFetch from '../hooks/useFetch.js'
import useDebounce from '../hooks/useDebounce.js'
import { createTestPost, getBrokenEndpoint, getTestPosts, getTestUsers, testApi } from '../services/api.js'
import { cn } from '../utils/helpers.js'

/**
 * API DEMO — an educational page about data fetching with Axios.
 *
 * Every request here goes to JSONPlaceholder (https://jsonplaceholder.typicode.com),
 * a free public API that returns FAKE test data. Nothing shown on this page
 * is real gym data, and POST requests are not actually saved by the API.
 */

// Local fallback dataset used when the network request fails
const FALLBACK_POSTS = [
  { id: 1, userId: 1, title: 'Local fallback: warm-up checklist', body: 'Shown because the remote request failed. This content is bundled with the site.' },
  { id: 2, userId: 1, title: 'Local fallback: hydration basics', body: 'Fallback data keeps the interface useful while offline or when an API is down.' },
  { id: 3, userId: 2, title: 'Local fallback: rest-day ideas', body: 'In a real app you might cache the last successful response instead.' },
]

function Panel({ step, title, icon: Icon, description, children, className }) {
  return (
    <section className={cn('border border-line bg-coal', className)} aria-labelledby={`panel-${step}`}>
      <header className="flex items-start gap-4 border-b border-line p-6 sm:p-8">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-lime text-ink">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Demo {step}</p>
          <h2 id={`panel-${step}`} className="font-display text-3xl font-extrabold uppercase leading-none text-white">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
        </div>
      </header>
      <div className="p-6 sm:p-8">{children}</div>
    </section>
  )
}

function Code({ children }) {
  return (
    <pre className="thin-scrollbar overflow-x-auto border border-line bg-ink p-4 font-mono text-[12.5px] leading-relaxed text-white/85">
      <code>{children}</code>
    </pre>
  )
}

/* ---------------- 1. GET with filters, loading, error, retry ---------------- */
function PostsDemo() {
  const [userId, setUserId] = useState('')
  const [query, setQuery] = useState('')
  const [useFallback, setUseFallback] = useState(false)
  const debounced = useDebounce(query, 250)

  // useCallback keeps the service function stable so useFetch only refetches
  // when userId actually changes.
  const fetchPosts = useCallback(({ signal }) => getTestPosts({ signal, userId: userId || undefined }), [userId])
  const { data, status, error, retry } = useFetch(fetchPosts)

  const source = useFallback ? FALLBACK_POSTS : data
  const visible = useMemo(() => {
    if (!source) return []
    const q = debounced.trim().toLowerCase()
    return source.filter((p) => !q || `${p.title} ${p.body}`.toLowerCase().includes(q)).slice(0, 12)
  }, [source, debounced])

  return (
    <Panel step="01" icon={Database} title="GET /posts" description="useEffect + useState via the useFetch hook. Change the user filter to trigger a new request (sent as ?userId=). Search filters the response on the client.">
      <div className="grid gap-3 md:grid-cols-[220px_1fr_auto]">
        <FormInput
          as="select"
          aria-label="Filter by user"
          name="userId"
          value={userId}
          onChange={(e) => {
            setUserId(e.target.value)
            setUseFallback(false)
          }}
          options={[{ value: '', label: 'All users' }, ...Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: `User ${i + 1}` }))]}
        />
        <SearchInput value={query} onChange={setQuery} placeholder="Search titles and bodies" label="Search posts" />
        <SecondaryButton icon={RefreshCw} onClick={retry}>
          Refetch
        </SecondaryButton>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted" role="status">
        <span className={cn('px-2 py-1 font-bold uppercase tracking-[0.14em]', status === 'success' ? 'bg-success/15 text-success' : status === 'error' ? 'bg-error/15 text-error' : 'bg-surface text-white')}>
          {useFallback ? 'fallback' : status}
        </span>
        {status === 'success' && !useFallback && <span>{data.length} posts received · showing {visible.length}</span>}
        {useFallback && <span>Showing bundled local data — not from the API</span>}
      </div>

      <div className="mt-6">
        {status === 'loading' && !useFallback && (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => (
              <SkeletonCard key={i} variant="list" />
            ))}
          </div>
        )}
        {status === 'error' && !useFallback && (
          <ErrorMessage title="Request failed" message={error?.friendlyMessage ?? error?.message} onRetry={retry}>
            <SecondaryButton size="sm" onClick={() => setUseFallback(true)}>
              Use local fallback
            </SecondaryButton>
          </ErrorMessage>
        )}
        {(status === 'success' || useFallback) &&
          (visible.length === 0 ? (
            <EmptyState title="No matching posts" description="Try a different search term." />
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {visible.map((post) => (
                <li key={post.id} className="border border-line bg-ink p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Post #{post.id} · user {post.userId}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold uppercase leading-tight text-white">{post.title}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{post.body}</p>
                </li>
              ))}
            </ul>
          ))}
      </div>
    </Panel>
  )
}

/* ---------------- 2. GET on demand ---------------- */
function UsersDemo() {
  // immediate: false — the request only starts when the user clicks Load
  const { data, status, error, retry } = useFetch(getTestUsers, { immediate: false })
  return (
    <Panel step="02" icon={Users} title="GET /users on demand" description="The request is not sent on mount. Clicking the button starts it — useful for data that is expensive or rarely needed.">
      {status === 'idle' && (
        <PrimaryButton icon={Play} arrow={false} onClick={retry}>
          Load users
        </PrimaryButton>
      )}
      {status === 'loading' && <LoadingSpinner label="Loading users" />}
      {status === 'error' && <ErrorMessage compact message={error?.friendlyMessage} onRetry={retry} />}
      {status === 'success' && (
        <div className="thin-scrollbar overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Test users from JSONPlaceholder</caption>
            <thead className="text-[11px] uppercase tracking-[0.14em] text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-4 font-semibold">Name</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Email</th>
                <th scope="col" className="py-3 font-semibold">City</th>
              </tr>
            </thead>
            <tbody>
              {data.map((u) => (
                <tr key={u.id} className="border-b border-line">
                  <td className="py-3 pr-4 font-medium text-white">{u.name}</td>
                  <td className="py-3 pr-4 text-muted">{u.email.toLowerCase()}</td>
                  <td className="py-3 text-muted">{u.address.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  )
}

/* ---------------- 3. POST ---------------- */
function PostDemo() {
  const [form, setForm] = useState({ title: 'Leg day check-in', body: 'Squats felt strong today: 5 × 5 at 100 kg.' })
  const [state, setState] = useState({ status: 'idle', response: null, error: null })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.body.trim()) {
      toast.error('Title and body are required.')
      return
    }
    setState({ status: 'loading', response: null, error: null })
    try {
      const response = await createTestPost({ ...form, userId: 1 })
      setState({ status: 'success', response, error: null })
    } catch (err) {
      setState({ status: 'error', response: null, error: err })
    }
  }

  return (
    <Panel step="03" icon={Send} title="POST /posts" description="Sends JSON with axios.post. JSONPlaceholder fakes the write: it echoes your data with id 101 but does not actually store it.">
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <FormInput label="Title" name="title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
          <FormInput as="textarea" rows={4} label="Body" name="body" value={form.body} onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))} />
          <PrimaryButton type="submit" icon={Send} arrow={false} disabled={state.status === 'loading'}>
            {state.status === 'loading' ? 'Sending…' : 'Send POST request'}
          </PrimaryButton>
        </form>
        <div aria-live="polite">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">Response</p>
          {state.status === 'idle' && <Code>{'// Submit the form to see the response here'}</Code>}
          {state.status === 'loading' && <LoadingSpinner label="Waiting for response" />}
          {state.status === 'error' && <ErrorMessage compact message={state.error?.friendlyMessage} />}
          {state.status === 'success' && <Code>{`HTTP ${state.response.status} Created\n\n${JSON.stringify(state.response.data, null, 2)}`}</Code>}
        </div>
      </div>
    </Panel>
  )
}

/* ---------------- 4. Error handling ---------------- */
function ErrorDemo() {
  const { status, error, retry } = useFetch(getBrokenEndpoint, { immediate: false })
  return (
    <Panel step="04" icon={ServerCrash} title="Error handling" description="Requests a URL that does not exist. The Axios interceptor converts the 404 into a friendly message, and the UI offers a retry.">
      {status === 'idle' && (
        <SecondaryButton icon={Play} onClick={retry}>
          Request a broken endpoint
        </SecondaryButton>
      )}
      {status === 'loading' && <LoadingSpinner label="Requesting" />}
      {status === 'error' && (
        <ErrorMessage title={`Error ${error?.response?.status ?? ''}`} message={error?.friendlyMessage} onRetry={retry}>
          <code className="self-center font-mono text-xs text-muted">GET /this-endpoint-does-not-exist</code>
        </ErrorMessage>
      )}
      {status === 'success' && <p className="text-sm text-muted">Unexpectedly succeeded.</p>}
    </Panel>
  )
}

/* ---------------- 5. Cancellation with AbortController ---------------- */
function CancelDemo() {
  const [state, setState] = useState('idle') // idle | loading | done | cancelled | error
  const [count, setCount] = useState(0)
  const controllerRef = useRef(null) // useRef: survives re-renders without causing them

  async function start() {
    controllerRef.current = new AbortController()
    setState('loading')
    try {
      // /photos returns 5,000 records — large enough to cancel mid-flight
      const response = await testApi.get('/photos', { signal: controllerRef.current.signal })
      setCount(response.data.length)
      setState('done')
    } catch (err) {
      setState(err.name === 'CanceledError' ? 'cancelled' : 'error')
    }
  }

  return (
    <Panel step="05" icon={Ban} title="Cancel a request" description="An AbortController signal is passed to Axios. Calling controller.abort() cancels the request — the same technique useFetch uses when a component unmounts.">
      <div className="flex flex-wrap items-center gap-3">
        <PrimaryButton icon={Play} arrow={false} onClick={start} disabled={state === 'loading'}>
          Start large request
        </PrimaryButton>
        <SecondaryButton icon={Ban} onClick={() => controllerRef.current?.abort()} disabled={state !== 'loading'}>
          Cancel
        </SecondaryButton>
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={state} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 text-sm text-muted" role="status">
          {state === 'idle' && 'Press start, then cancel quickly.'}
          {state === 'loading' && 'Request in flight…'}
          {state === 'done' && `Completed: received ${count.toLocaleString()} records (too slow to cancel this time).`}
          {state === 'cancelled' && <span className="font-semibold text-lime">Request cancelled by AbortController.</span>}
          {state === 'error' && <span className="text-error">The request failed.</span>}
        </motion.p>
      </AnimatePresence>
    </Panel>
  )
}

export default function ApiDemo() {
  useDocumentTitle('API Demo')
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'API Demo' }]}
        eyebrow="For developers"
        title={['API', 'playground.']}
        description="Live examples of GET and POST requests with Axios, loading and error states, retries, cancellation and fallback data."
        aside={
          <DemoBadge className="max-w-xs">
            <span>Test data from JSONPlaceholder — not real gym data</span>
          </DemoBadge>
        }
      />

      <section className="bg-ink pb-24">
        <div className="container-x grid gap-6">
          <div className="grid gap-6 border border-line bg-coal p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <h2 className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase text-white">
                <FlaskConical className="h-5 w-5 text-lime" aria-hidden="true" /> How it is wired
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                All requests go through one Axios instance in <code className="text-white">src/services/api.js</code>, with a base URL, a timeout and a response interceptor that
                adds a friendly error message.
              </p>
            </div>
            <Code>{`export const testApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

const { data, status, error, retry } = useFetch(getTestPosts)`}</Code>
          </div>

          <PostsDemo />
          <div className="grid gap-6 xl:grid-cols-2">
            <UsersDemo />
            <ErrorDemo />
          </div>
          <PostDemo />
          <CancelDemo />
        </div>
      </section>
    </>
  )
}
