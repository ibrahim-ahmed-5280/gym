import { createContext } from 'react'

/**
 * Context objects live in their own file (separate from the Provider
 * components) so Vite Fast Refresh works reliably.
 *
 *  AuthContext    -> demo user session (login / register / logout / profile)
 *  FitnessContext -> favourites, bookings, goals, workout log, membership
 */
export const AuthContext = createContext(null)
export const FitnessContext = createContext(null)
