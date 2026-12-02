/**
 * Small, dependency-free helper functions shared across the app.
 */

/** Join class names, skipping falsy values: cn('a', isOn && 'b') -> 'a b' */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/** Format a number as a USD price without decimals: 69 -> "$69" */
export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

/** Format an ISO date string: "2026-12-02" -> "Dec 2, 2026" */
export function formatDate(iso, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
  if (!iso) return ''
  // Parse YYYY-MM-DD as a local date (avoids timezone off-by-one bugs)
  const date = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T00:00:00`) : new Date(iso)
  return new Intl.DateTimeFormat('en-US', options).format(date)
}

/** Relative time for activity feeds: "5 min ago", "2 days ago" */
export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.round(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hr${hours > 1 ? 's' : ''} ago`
  const days = Math.round(hours / 24)
  return `${days} day${days > 1 ? 's' : ''} ago`
}

/** Local date as YYYY-MM-DD (used as keys in the workout log) */
export function toISODate(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Monday of the week containing `date` */
export function startOfWeek(date = new Date()) {
  const d = new Date(date)
  const day = (d.getDay() + 6) % 7 // Monday = 0
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - day)
  return d
}

/** Unique id for demo records */
export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}

/** Initials for avatars: "Maya Torres" -> "MT" */
export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

/** Pad a number to two digits: 3 -> "03" (used for editorial numbering) */
export function pad(n) {
  return String(n).padStart(2, '0')
}

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** Jump to the top of the page without smooth scrolling */
export function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}
