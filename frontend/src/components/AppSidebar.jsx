import React from "react";
import {
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavItem,
  CNavTitle,
  CSidebarToggler,
  CButton,
} from "@coreui/react";

import CIcon from "@coreui/icons-react";

import {
  cilShieldAlt,
  cilBug,
  cilLockLocked,
  cilPeople,
  cilSettings,
  cilChart,
  cilHistory,
  cilUser,
  cilApplications,
  cilX,
} from "@coreui/icons";

import { NavLink } from "react-router-dom";

const AppSidebar = ({ sidebarVisible, setSidebarVisible }) => {
  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const isSuperadmin = user?.role === "superadmin";
  const isAdmin = ["admin", "superadmin"].includes(user?.role);

  const renderLink = (path, label, icon) => (
  <CNavItem key={path}>
    <NavLink
      to={path}
      className={({ isActive }) =>
        `nav-link d-flex align-items-center ${
          isActive ? "active" : ""
        }`
      }
      onClick={() => setSidebarVisible(false)}
    >
      <CIcon icon={icon} className="nav-icon me-2" />
      {label}
    </NavLink>
  </CNavItem>
);

  return (
    <CSidebar
      visible={sidebarVisible}
      onVisibleChange={setSidebarVisible}
      className="border-end"
      colorScheme="dark"
      position="fixed"
      style={{ width: "256px" }}
    >
      <CSidebarHeader className="border-bottom">
        <CSidebarBrand className="d-flex align-items-center gap-2">
          <CIcon icon={cilShieldAlt} height={28} />
          <span className="fw-bold">ANVEXA</span>
        </CSidebarBrand>

        <CButton
          color="transparent"
          className="d-md-none border-0 shadow-none"
          onClick={() => setSidebarVisible(false)}
          aria-label="Close sidebar"
        >
          <CIcon icon={cilX} size="lg" />
        </CButton>
      </CSidebarHeader>

      <CSidebarNav>
        <CNavTitle>GENERAL</CNavTitle>

        {isAdmin && renderLink("/dashboard", "Dashboard", cilApplications)}

        {isSuperadmin && (
          <>
            {renderLink("/organizations", "Organizations", cilShieldAlt)}
            {renderLink("/users", "User Management", cilPeople)}
          </>
        )}

        {user?.role === "admin" && (
          renderLink("/users", "User Management", cilPeople)
        )}

        <CNavTitle>SECURITY OPERATIONS</CNavTitle>

        {renderLink("/threats", "Threat Detection", cilBug)}
        {renderLink("/vulnerabilities", "Vulnerabilities", cilShieldAlt)}
        {renderLink("/incidents", "Incident Management", cilHistory)}
        {renderLink("/access-control", "Access Control", cilLockLocked)}

        <CNavTitle>ANALYTICS</CNavTitle>

        {renderLink("/reports", "Reports & Analytics", cilChart)}
        {renderLink("/activity-logs", "Activity Logs", cilApplications)}

        <CNavTitle>ADMINISTRATION</CNavTitle>

        {renderLink("/profile", "My Profile", cilUser)}
        {renderLink("/settings", "Settings", cilSettings)}
      </CSidebarNav>

      <div className="border-top p-3 mt-auto">
        <div className="small text-body-secondary">
          ANVEXA Security Platform
        </div>
        <div className="small">Version 1.0.0</div>
      </div>
    </CSidebar>
  );
};

export default AppSidebar;