import React, { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'

import AppSidebar from './components/AppSidebar'
import AppHeader from './components/AppHeader'
import Dashboard from './views/dashboard/Dashboard'
import Login from './views/auth/Login'

function ProtectedRoute() {
  const token =
    localStorage.getItem('token') ||
    sessionStorage.getItem('token')

  const user =
    JSON.parse(
      localStorage.getItem('user') ||
      sessionStorage.getItem('user') ||
      'null'
    )

  if (!token || !user || user.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function AppLayout() {
  const [sidebarVisible, setSidebarVisible] = useState(true)

  return (
    <div className="min-h-screen overflow-x-clip">
      <AppSidebar
        sidebarVisible={sidebarVisible}
        setSidebarVisible={setSidebarVisible}
      />

      <div
        className={`min-h-screen min-w-0 transition-[margin] duration-200 ease-in-out ${
          sidebarVisible ? 'md:ml-64' : 'ml-0'
        }`}
      >
        <AppHeader
          sidebarVisible={sidebarVisible}
          setSidebarVisible={setSidebarVisible}
        />

        <main className="min-w-0 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public login page: no sidebar or header */}
        <Route path="/login" element={<Login />} />

        {/* Protected application pages */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

