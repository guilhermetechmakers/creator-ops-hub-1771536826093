import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider, useAuth } from '@/contexts/auth-context'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { VerifyEmailPage } from '@/pages/verify-email'
import { ForgotPasswordPage } from '@/pages/forgot-password'
import { NotFoundPage } from '@/pages/not-found'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { DashboardOverview } from '@/pages/dashboard/overview'
import { FileLibraryPage } from '@/pages/dashboard/library'
import { ContentStudioPage } from '@/pages/dashboard/studio'
import { ContentEditorPage } from '@/pages/dashboard/studio-editor'
import { ResearchHubPage } from '@/pages/dashboard/research'
import { EditorialCalendarPage } from '@/pages/dashboard/calendar'
import { IntegrationsPage } from '@/pages/dashboard/integrations'
import { AnalyticsPage } from '@/pages/dashboard/analytics'
import { SettingsPage } from '@/pages/dashboard/settings'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-primary" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-primary" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <SignupPage />
              </PublicRoute>
            }
          />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard/overview" replace />} />
            <Route path="overview" element={<DashboardOverview />} />
            <Route path="library" element={<FileLibraryPage />} />
            <Route path="studio" element={<ContentStudioPage />} />
            <Route path="studio/new" element={<ContentEditorPage />} />
            <Route path="studio/:id" element={<ContentEditorPage />} />
            <Route path="research" element={<ResearchHubPage />} />
            <Route path="calendar" element={<EditorialCalendarPage />} />
            <Route path="integrations" element={<IntegrationsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="/privacy" element={<div className="p-8">Privacy Policy</div>} />
          <Route path="/terms" element={<div className="p-8">Terms of Service</div>} />
          <Route path="/help" element={<div className="p-8">Help & About</div>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </AuthProvider>
  )
}
