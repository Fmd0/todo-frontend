import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import AppLayout from './layouts/AppLayout'

const HomePage = lazy(() => import('./pages/Home'))
const CalendarPage = lazy(() => import('./pages/Calendar'))
const FocusPage = lazy(() => import('./pages/Focus'))
const LeaderboardPage = lazy(() => import('./pages/Leaderboard'))
const NotFoundPage = lazy(() => import('./pages/NotFound'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'focus', element: <FocusPage /> },
      { path: 'leaderboard', element: <LeaderboardPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
