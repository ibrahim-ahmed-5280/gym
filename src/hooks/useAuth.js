import { useContext } from 'react'
import { AuthContext, FitnessContext } from '../context/contexts.js'

/**
 * useAuth / useFitness — CUSTOM HOOKS wrapping useContext.
 * Components call `const { user, login } = useAuth()` instead of
 * importing the context object directly. The guard gives a clear error
 * if a component is rendered outside its Provider.
 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

export function useFitness() {
  const ctx = useContext(FitnessContext)
  if (!ctx) throw new Error('useFitness must be used inside <FitnessProvider>')
  return ctx
}
