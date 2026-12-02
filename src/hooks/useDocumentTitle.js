import { useEffect } from 'react'

/**
 * useDocumentTitle — CUSTOM HOOK
 * Updates the browser tab title for each page (a side effect, so it
 * belongs in useEffect). The previous title is restored on unmount.
 */
export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title ? `${title} — IRONCORE FITNESS` : 'IRONCORE FITNESS — Built Different.'
    return () => {
      document.title = previous
    }
  }, [title])
}
