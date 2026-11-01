import { createBrowserRouter } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import PortalLayout from '@/components/layout/PortalLayout'
import { RequireAuth } from '@/features/auth/components/RequireAuth'
import DashboardPage from '@/pages/admin/DashboardPage'
import LoginPage from '@/pages/LoginPage'
import NotFoundPage from '@/pages/NotFoundPage'
import HomePage from '@/pages/portal/HomePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PortalLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
  { path: '/login', element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [{ index: true, element: <DashboardPage /> }],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
