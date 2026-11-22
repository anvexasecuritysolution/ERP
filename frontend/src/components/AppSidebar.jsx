import React from 'react'
import {
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavItem,
  CNavTitle,
  CNavGroup,
  CSidebarToggler,
  CButton,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import {
  cilSpeedometer,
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
} from '@coreui/icons'

import { NavLink } from 'react-router-dom'

const AppSidebar = ({ sidebarVisible, setSidebarVisible }) => {
  return (
    <CSidebar
      visible={sidebarVisible}
  onVisibleChange={setSidebarVisible}
  className="border-end"
  colorScheme="dark"
  position="fixed"
  style={{ width: '256px' }}
    >
      {/* Sidebar Header */}
      <CSidebarHeader className="border-bottom">
        <CSidebarBrand className="d-flex align-items-center gap-2">
          <CIcon icon={cilShieldAlt} height={28} />
          <span className="fw-bold">ANVEXA</span>
        </CSidebarBrand>
        
         {/* Mobile Close Button */}
    <CButton
      color="transparent"
      className="d-md-none border-0 shadow-none"
      onClick={() => setSidebarVisible(false)}
      aria-label="Close sidebar"
    >
      <CIcon icon={cilX} size="lg" />
    </CButton>
      </CSidebarHeader>

      {/* Sidebar Navigation */}
      <CSidebarNav>
        <CNavTitle>GENERAL</CNavTitle>

        <CNavItem>
          <NavLink to="/dashboard" className="nav-link">
            <CIcon icon={cilSpeedometer} className="nav-icon" />
            Dashboard
          </NavLink>
        </CNavItem>

        <CNavTitle>SECURITY OPERATIONS</CNavTitle>

        <CNavItem>
          <NavLink to="/threats" className="nav-link">
            <CIcon icon={cilBug} className="nav-icon" />
            Threat Detection
          </NavLink>
        </CNavItem>

        <CNavItem>
          <NavLink to="/vulnerabilities" className="nav-link">
            <CIcon icon={cilShieldAlt} className="nav-icon" />
            Vulnerabilities
          </NavLink>
        </CNavItem>

        <CNavItem>
          <NavLink to="/incidents" className="nav-link">
            <CIcon icon={cilHistory} className="nav-icon" />
            Incident Management
          </NavLink>
        </CNavItem>

        <CNavItem>
          <NavLink to="/access-control" className="nav-link">
            <CIcon icon={cilLockLocked} className="nav-icon" />
            Access Control
          </NavLink>
        </CNavItem>

        <CNavTitle>ANALYTICS</CNavTitle>

        <CNavItem>
          <NavLink to="/reports" className="nav-link">
            <CIcon icon={cilChart} className="nav-icon" />
            Reports & Analytics
          </NavLink>
        </CNavItem>

        <CNavItem>
          <NavLink to="/activity-logs" className="nav-link">
            <CIcon icon={cilApplications} className="nav-icon" />
            Activity Logs
          </NavLink>
        </CNavItem>

        <CNavTitle>ADMINISTRATION</CNavTitle>

        <CNavItem>
          <NavLink to="/users" className="nav-link">
            <CIcon icon={cilPeople} className="nav-icon" />
            User Management
          </NavLink>
        </CNavItem>

        <CNavItem>
          <NavLink to="/profile" className="nav-link">
            <CIcon icon={cilUser} className="nav-icon" />
            My Profile
          </NavLink>
        </CNavItem>

        <CNavItem>
          <NavLink to="/settings" className="nav-link">
            <CIcon icon={cilSettings} className="nav-icon" />
            Settings
          </NavLink>
        </CNavItem>
      </CSidebarNav>

      {/* Sidebar Footer */}
      <div className="border-top p-3 mt-auto">
        <div className="small text-body-secondary">
          ANVEXA Security Platform
        </div>
        <div className="small">Version 1.0.0</div>
      </div>
    </CSidebar>
  )
}

export default AppSidebar

