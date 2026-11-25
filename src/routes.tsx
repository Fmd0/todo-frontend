import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import { PageFallback } from './components/PageFallback'
import { RequireAuth } from './features/auth/components/RequireAuth'
import AppLayout from './layouts/AppLayout'

const HomePage = lazy(() => import('./pages/Home'))
const FocusPage = lazy(() => import('./pages/Focus'))
const LeaderboardPage = lazy(() => import('./pages/Leaderboard'))
const MallPage = lazy(() => import('./pages/Mall'))
const ProfilePage = lazy(() => import('./pages/Profile'))
const LoginPage = lazy(() => import('./pages/Login'))
const RegisterPage = lazy(() => import('./pages/Register'))
const NotFoundPage = lazy(() => import('./pages/NotFound'))

function AuthSuspend({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <AuthSuspend>
        <LoginPage />
      </AuthSuspend>
    ),
  },
  {
    path: '/register',
    element: (
      <AuthSuspend>
        <RegisterPage />
      </AuthSuspend>
    ),
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'focus',
        element: (
          <RequireAuth>
            <FocusPage />
          </RequireAuth>
        ),
      },
      {
        path: 'leaderboard',
        element: (
          <RequireAuth>
            <LeaderboardPage />
          </RequireAuth>
        ),
      },
      {
        path: 'mall',
        element: (
          <RequireAuth>
            <MallPage />
          </RequireAuth>
        ),
      },
      {
        path: 'profile',
        element: (
          <RequireAuth>
            <ProfilePage />
          </RequireAuth>
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
