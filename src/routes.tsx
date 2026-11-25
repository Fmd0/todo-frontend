import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import AppLayout from './layouts/AppLayout'

const HomePage = lazy(() => import('./pages/Home'))
const FocusPage = lazy(() => import('./pages/Focus'))
const LeaderboardPage = lazy(() => import('./pages/Leaderboard'))
const MallPage = lazy(() => import('./pages/Mall'))
const ProfilePage = lazy(() => import('./pages/Profile'))
const NotFoundPage = lazy(() => import('./pages/NotFound'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'focus', element: <FocusPage /> },
      { path: 'leaderboard', element: <LeaderboardPage /> },
      { path: 'mall', element: <MallPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
