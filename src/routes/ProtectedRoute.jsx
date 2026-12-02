import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

/**
 * ProtectedRoute — guards pages that need a (demo) login.
 *
 * If there is no user we <Navigate> to /login and remember where the
 * visitor wanted to go (location.state.from). After logging in, the Login
 * page sends them back there with useNavigate().
 *
 * It renders <Outlet /> so it can wrap a whole group of nested routes.
 */
export default function ProtectedRoute({ redirectTo = '/login' }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />
  }
  return <Outlet />
}
