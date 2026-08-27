import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { BrandLogo, Skeleton } from '../shared/ui'
import { useAuth } from '../features/auth/useAuth'
import './app.css'

export function AppLoader() {
  return (
    <div className="app-loader" role="status" aria-label="Cargando Fluxo">
      <BrandLogo size="md" />
      <div className="app-loader__lines"><Skeleton height="0.75rem" width="9rem" /><Skeleton height="0.75rem" width="6rem" /></div>
    </div>
  )
}

export function PublicOnlyRoute() {
  const { user, profile, loading } = useAuth()
  if (loading) return <AppLoader />
  if (user) return <Navigate replace to={profile?.onboardingComplete ? '/dashboard' : '/onboarding'} />
  return <Outlet />
}

type ProtectedRouteProps = {
  onboarding: 'complete' | 'incomplete'
}

export function ProtectedRoute({ onboarding }: ProtectedRouteProps) {
  const { user, profile, loading } = useAuth()
  const location = useLocation()
  if (loading) return <AppLoader />
  if (!user) return <Navigate replace state={{ from: location.pathname }} to="/login" />
  if (onboarding === 'complete' && !profile?.onboardingComplete) return <Navigate replace to="/onboarding" />
  if (onboarding === 'incomplete' && profile?.onboardingComplete) return <Navigate replace to="/dashboard" />
  return <Outlet />
}

