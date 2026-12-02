import { useCallback, useEffect, useState } from 'react'

/**
 * useFetch — CUSTOM HOOK for API requests
 *
 * Pass any service function that accepts `{ signal }` and returns a Promise.
 * The hook manages the complete request lifecycle:
 *
 *   status: 'idle' -> 'loading' -> 'success' | 'error'
 *
 *   const { data, status, error, retry } = useFetch(getExercises)
 *
 * Request cancellation: an AbortController is created for every request
 * and aborted in the effect cleanup. This prevents "state update on an
 * unmounted component" bugs and duplicate requests in React StrictMode.
 */
export default function useFetch(serviceFn, { immediate = true } = {}) {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState(immediate ? 'loading' : 'idle')
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(immediate ? 1 : 0)

  useEffect(() => {
    if (attempt === 0) return undefined // not started yet

    const controller = new AbortController()

    async function run() {
      setStatus('loading')
      setError(null)
      try {
        const result = await serviceFn({ signal: controller.signal })
        setData(result)
        setStatus('success')
      } catch (err) {
        if (err.name === 'CanceledError' || err.name === 'AbortError') return // request was cancelled on purpose
        setError(err)
        setStatus('error')
      }
    }

    run()
    return () => controller.abort() // cleanup -> cancel in-flight request
  }, [serviceFn, attempt])

  // Calling retry() bumps `attempt`, which re-runs the effect above.
  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  return {
    data,
    status,
    error,
    retry,
    isLoading: status === 'loading',
    isError: status === 'error',
    isSuccess: status === 'success',
  }
}
