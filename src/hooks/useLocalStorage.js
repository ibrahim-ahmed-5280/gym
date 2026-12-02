import { useEffect, useState } from 'react'

/**
 * useLocalStorage — CUSTOM HOOK
 * Works exactly like useState, but the value is also saved to localStorage
 * so it survives page refreshes.
 *
 *   const [favorites, setFavorites] = useLocalStorage('ironcore:favorites', [])
 *
 * - The initial value is read lazily (only once) from localStorage.
 * - useEffect writes the value back whenever it changes (synchronisation).
 * - A 'storage' event listener keeps multiple browser tabs in sync,
 *   and the cleanup function removes the listener on unmount.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    // initialValue may be a function (lazy initialiser), just like useState
    const fallback = () => (typeof initialValue === 'function' ? initialValue() : initialValue)
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : fallback()
    } catch {
      return fallback() // private mode or corrupted JSON
    }
  })

  // Synchronise state -> localStorage
  useEffect(() => {
    try {
      if (value === undefined || value === null) window.localStorage.removeItem(key)
      else window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full or unavailable — the app keeps working in memory */
    }
  }, [key, value])

  // Synchronise other tabs -> state
  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== key) return
      try {
        setValue(event.newValue !== null ? JSON.parse(event.newValue) : null)
      } catch {
        /* ignore malformed values */
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage) // cleanup
  }, [key])

  return [value, setValue]
}
