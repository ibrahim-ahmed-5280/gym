import { useEffect, useState } from 'react'

/**
 * useDebounce — CUSTOM HOOK
 * Returns `value` only after it has stopped changing for `delay` ms.
 * Used by search inputs so filtering does not run on every keystroke.
 */
export default function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer) // cleanup: cancel the previous timer
  }, [value, delay])

  return debounced
}
