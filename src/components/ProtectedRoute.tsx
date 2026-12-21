import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context'
import type { UserRole } from '../types'

export function ProtectedRoute({ requiredRole = 'admin', loginPath = '/admin/login' }: {
  requiredRole?: UserRole
  loginPath?: string
}) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="app-loading">Loading portal…</div>
  if (!user || user.role !== requiredRole) return <Navigate to={loginPath} replace state={{ from: location }} />
  return <Outlet />
}
