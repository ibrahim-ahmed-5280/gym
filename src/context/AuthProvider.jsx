import { useCallback, useMemo } from 'react'
import { AuthContext } from './contexts.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

/**
 * AuthProvider — DEMO AUTHENTICATION (Context API + LocalStorage)
 *
 * IMPORTANT: there is no backend. This provider only simulates a session
 * so protected routes can be demonstrated. Passwords are NEVER stored —
 * we only keep the name and email of the "logged in" demo user.
 */

const DEFAULT_PREFERENCES = { units: 'metric', emailUpdates: true, reminders: true }

function nameFromEmail(email) {
  const local = email.split('@')[0].replace(/[._-]+/g, ' ')
  return local.replace(/\b\w/g, (c) => c.toUpperCase()).trim() || 'Member'
}

function buildUser({ name, email }) {
  return {
    name,
    email: email.trim().toLowerCase(),
    joinedAt: new Date().toISOString(),
    phone: '',
    fitnessLevel: 'Intermediate',
    goal: 'Build strength',
    preferences: DEFAULT_PREFERENCES,
  }
}

export default function AuthProvider({ children }) {
  // The current session and a list of registered demo accounts (name + email only)
  const [user, setUser] = useLocalStorage('ironcore:user', null)
  const [accounts, setAccounts] = useLocalStorage('ironcore:accounts', [])

  const login = useCallback(
    ({ email }) => {
      const normalised = email.trim().toLowerCase()
      const existing = accounts.find((a) => a.email === normalised)
      const nextUser = buildUser({ name: existing?.name ?? nameFromEmail(normalised), email: normalised })
      setUser(nextUser)
      return nextUser
    },
    [accounts, setUser],
  )

  const demoLogin = useCallback(() => {
    const demo = buildUser({ name: 'Alex Morgan', email: 'alex.morgan@ironcore.example' })
    setUser(demo)
    return demo
  }, [setUser])

  const register = useCallback(
    ({ name, email }) => {
      const normalised = email.trim().toLowerCase()
      setAccounts((prev) => [...prev.filter((a) => a.email !== normalised), { name: name.trim(), email: normalised }])
      const nextUser = buildUser({ name: name.trim(), email: normalised })
      setUser(nextUser)
      return nextUser
    },
    [setAccounts, setUser],
  )

  const logout = useCallback(() => setUser(null), [setUser])

  const updateProfile = useCallback(
    (patch) => setUser((prev) => (prev ? { ...prev, ...patch, preferences: { ...prev.preferences, ...patch.preferences } } : prev)),
    [setUser],
  )

  // useMemo keeps the context value stable, so consumers only re-render
  // when the user actually changes.
  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, demoLogin, register, logout, updateProfile }),
    [user, login, demoLogin, register, logout, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
