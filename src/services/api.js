import axios from 'axios'

/**
 * CENTRALISED API SERVICE LAYER (Axios)
 * ------------------------------------------------------------------
 * Components never call axios directly. They import small service
 * functions from this file, which keeps networking logic in one place.
 *
 *  localApi  -> static JSON files served by Vite from /public/data
 *               (our own gym data, e.g. the exercise library)
 *  testApi   -> JSONPlaceholder, a free public FAKE REST API used for
 *               learning. POST requests are accepted but NOT stored and
 *               nothing is emailed or booked for real.
 *
 * Every function accepts an optional `{ signal }` from an AbortController
 * so requests can be cancelled when a component unmounts.
 */

export const localApi = axios.create({
  baseURL: `${import.meta.env.BASE_URL}data`,
  timeout: 10000,
})

export const testApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json; charset=UTF-8' },
})

/**
 * Response interceptor: turn every Axios error into a friendly message
 * the UI can display. Cancelled requests are passed through untouched.
 */
function friendlyError(error) {
  if (axios.isCancel(error)) return Promise.reject(error)
  let message = 'Something went wrong. Please try again.'
  if (error.code === 'ECONNABORTED') message = 'The request timed out. Check your connection and retry.'
  else if (!error.response) message = 'Network error — the server could not be reached.'
  else if (error.response.status === 404) message = 'The requested resource was not found (404).'
  else if (error.response.status >= 500) message = `The server returned an error (${error.response.status}).`
  error.friendlyMessage = message
  return Promise.reject(error)
}

localApi.interceptors.response.use((response) => response, friendlyError)
testApi.interceptors.response.use((response) => response, friendlyError)

/* --------------------------- Gym data (local) --------------------------- */

/** GET the exercise library (static JSON shipped with the site) */
export async function getExercises({ signal } = {}) {
  const response = await localApi.get('/exercises.json', { signal })
  return response.data.exercises
}

/* ------------------- JSONPlaceholder (testing API) --------------------- */

/** GET /posts — optional userId filter is sent as a query string (?userId=1) */
export async function getTestPosts({ signal, userId } = {}) {
  const response = await testApi.get('/posts', { signal, params: userId ? { userId } : undefined })
  return response.data
}

/** GET /users */
export async function getTestUsers({ signal } = {}) {
  const response = await testApi.get('/users', { signal })
  return response.data
}

/** POST /posts — the API echoes the payload back with a fake id (101) */
export async function createTestPost(payload, { signal } = {}) {
  const response = await testApi.post('/posts', payload, { signal })
  return { status: response.status, data: response.data }
}

/**
 * Contact form "submission". Sends the form to JSONPlaceholder purely to
 * demonstrate an Axios POST request. No email is sent to anyone.
 */
export async function sendContactMessage(form, { signal } = {}) {
  const response = await testApi.post(
    '/posts',
    { title: `[IRONCORE contact] ${form.subject}`, body: form.message, name: form.name, email: form.email },
    { signal },
  )
  return response.data
}

/** Deliberately request a URL that does not exist — used to demo error states */
export async function getBrokenEndpoint({ signal } = {}) {
  const response = await testApi.get('/this-endpoint-does-not-exist', { signal })
  return response.data
}
