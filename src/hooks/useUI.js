import { useEffect, useState } from 'react'

/**
 * Small UI-related custom hooks that attach external event listeners.
 * Each one demonstrates the "subscribe in useEffect, unsubscribe in cleanup" pattern.
 */

/** true once the page is scrolled past `offset` pixels (used by the sticky navbar) */
export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > offset)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}

/** Lock page scrolling while `locked` is true (mobile menu, modals) */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [locked])
}

/** Call `handler` when the Escape key is pressed while `active` */
export function useEscapeKey(handler, active = true) {
  useEffect(() => {
    if (!active) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') handler(event)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [handler, active])
}

/** Call `handler` when a click happens outside `ref` */
export function useClickOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return undefined
    const onPointer = (event) => {
      if (ref.current && !ref.current.contains(event.target)) handler(event)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [ref, handler, active])
}
