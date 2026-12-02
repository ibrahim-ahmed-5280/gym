import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTopInstant } from '../../utils/helpers.js'

/**
 * ScrollToTop — scroll restoration for a Single Page Application.
 * Browsers do not reset the scroll position when React Router changes
 * the URL, so we do it ourselves in an effect.
 *
 * mode="route" (default)  scroll on every pathname change
 * mode="mount"            scroll once when the layout mounts
 *                         (MainLayout scrolls after its exit animation instead)
 */
export default function ScrollToTop({ mode = 'route' }) {
  const { pathname } = useLocation()
  const dependency = mode === 'route' ? pathname : 'mount'

  useEffect(() => {
    scrollToTopInstant()
  }, [dependency])

  return null
}
