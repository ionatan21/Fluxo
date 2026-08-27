import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { LandingPage } from '../features/landing/pages/LandingPage'
import { LoginPage } from '../features/auth/pages/LoginPage'
import { RegisterPage } from '../features/auth/pages/RegisterPage'
import { ForgotPasswordPage } from '../features/auth/pages/ForgotPasswordPage'
import { OnboardingPage } from '../features/onboarding/pages/OnboardingPage'
import { NotFoundPage } from '../features/navigation/pages/NotFoundPage'
import { AppLoader, ProtectedRoute, PublicOnlyRoute } from './RouteGuards'

const DesignSystemPage = lazy(() => import('../App'))
const DashboardPage = lazy(() => import('../features/dashboard/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })))

export function AppRouter() {
  return (
    <Routes>
      <Route element={<LandingPage />} path="/" />
      <Route element={<PublicOnlyRoute />}>
        <Route element={<LoginPage />} path="/login" />
        <Route element={<RegisterPage />} path="/register" />
        <Route element={<ForgotPasswordPage />} path="/forgot-password" />
      </Route>
      <Route element={<ProtectedRoute onboarding="incomplete" />}>
        <Route element={<OnboardingPage />} path="/onboarding" />
      </Route>
      <Route element={<ProtectedRoute onboarding="complete" />}>
        <Route element={<Suspense fallback={<AppLoader />}><DashboardPage /></Suspense>} path="/dashboard" />
      </Route>
      {import.meta.env.DEV && (
        <Route element={<Suspense fallback={<AppLoader />}><DesignSystemPage /></Suspense>} path="/design-system" />
      )}
      <Route element={<NotFoundPage />} path="*" />
    </Routes>
  )
}
