import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import AppSidebar from "./components/AppSidebar";
import AppHeader from "./components/AppHeader";

import Dashboard from "./views/dashboard/Dashboard";
import Login from "./views/auth/Login";
import Users from "./views/users/Users.jsx";
import Organizations from "./views/organizations/Organizations.jsx";

import RoleRoute from "./components/RoleRoute.jsx";

// Protected Route
const ProtectedRoute = () => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!["admin", "superadmin"].includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

// Application Layout
function AppLayout() {
  const [sidebarVisible, setSidebarVisible] = useState(true);

  return (
    <div className="min-h-screen overflow-x-clip">

      <AppSidebar
        sidebarVisible={sidebarVisible}
        setSidebarVisible={setSidebarVisible}
      />

      <div
        className={`min-h-screen min-w-0 transition-[margin] duration-200 ease-in-out ${
          sidebarVisible ? "md:ml-64" : "ml-0"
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
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route element={<AppLayout />}>

            {/* Admin and Superadmin */}
            <Route path="/dashboard" element={<Dashboard />} />

            <Route element={<RoleRoute allowedRoles={["admin", "superadmin"]} />}>
              <Route path="/users" element={<Users />} />
            </Route>

            {/* Superadmin Only */}
            <Route element={<RoleRoute allowedRoles={["superadmin"]} />}>
              <Route
                path="/organizations"
                element={<Organizations />}
              />
            </Route>

          </Route>

        </Route>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;