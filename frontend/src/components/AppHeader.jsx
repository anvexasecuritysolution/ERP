import React from 'react'
import { useNavigate } from 'react-router-dom'

import {
  CHeader,
  CContainer,
  CHeaderToggler,
  CHeaderNav,
  CNavItem,
  CNavLink,
  CBadge,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CAvatar,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'

import {
  cilMenu,
  cilSearch,
  cilBell,
  cilUser,
  cilSettings,
  cilAccountLogout,
} from '@coreui/icons'

const AppHeader = ({ sidebarVisible, setSidebarVisible }) => {
  const navigate = useNavigate()

  // Get the logged-in user
  const storedUser =
    localStorage.getItem('user') ||
    sessionStorage.getItem('user')

  let user = null

  try {
    user = storedUser ? JSON.parse(storedUser) : null
  } catch {
    user = null
  }

  const userName = user?.name || 'Administrator'
  const userEmail = user?.email || ''
  const userInitial = userName.charAt(0).toUpperCase()

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')

    navigate('/login', { replace: true })
  }

  return (
    <CHeader className="border-bottom px-4" position="sticky">
      <CContainer
        fluid
        className="px-0 d-flex align-items-center justify-content-between"
      >

        {/* Left Section */}
        <div className="d-flex align-items-center gap-3">

          {/* Sidebar Toggle */}
          <CHeaderToggler
            onClick={() => setSidebarVisible(!sidebarVisible)}
            aria-label="Toggle sidebar"
          >
            <CIcon icon={cilMenu} size="lg" />
          </CHeaderToggler>

          {/* Search */}
          <CInputGroup
            className="d-none d-md-flex"
            style={{ width: '280px' }}
          >
            <CInputGroupText>
              <CIcon icon={cilSearch} />
            </CInputGroupText>

            <CFormInput
              placeholder="Search threats, users..."
              aria-label="Search"
            />
          </CInputGroup>

        </div>

        {/* Right Section */}
        <CHeaderNav className="ms-auto align-items-center gap-3">

          {/* Security Status */}
          <CNavItem className="d-none d-lg-flex">
            <CNavLink className="d-flex align-items-center gap-2">
              <CBadge color="success" shape="rounded-pill">
                System Secure
              </CBadge>
            </CNavLink>
          </CNavItem>

          {/* Notifications */}
          <CDropdown variant="nav-item">
            <CDropdownToggle
              caret={false}
              className="position-relative"
              aria-label="Notifications"
            >
              <CIcon icon={cilBell} size="lg" />

              <CBadge
                color="danger"
                shape="rounded-pill"
                className="position-absolute top-0 start-100 translate-middle"
              >
                3
              </CBadge>
            </CDropdownToggle>

            <CDropdownMenu placement="bottom-end">
              <CDropdownItem disabled>
                <strong>Notifications</strong>
              </CDropdownItem>

              <CDropdownDivider />

              <CDropdownItem href="#threats">
                <div className="fw-semibold">
                  Threat detected
                </div>

                <small className="text-body-secondary">
                  Suspicious activity detected.
                </small>
              </CDropdownItem>

              <CDropdownItem href="#incidents">
                <div className="fw-semibold">
                  Incident update
                </div>

                <small className="text-body-secondary">
                  An incident requires review.
                </small>
              </CDropdownItem>

              <CDropdownItem href="#security">
                <div className="fw-semibold">
                  Security scan completed
                </div>

                <small className="text-body-secondary">
                  Review your latest scan.
                </small>
              </CDropdownItem>
            </CDropdownMenu>
          </CDropdown>

          {/* User Profile */}
          <CDropdown variant="nav-item">
            <CDropdownToggle
              caret
              className="d-flex align-items-center gap-2"
            >
              <CAvatar
                color="primary"
                textColor="white"
                size="md"
              >
                {userInitial}
              </CAvatar>

              <span className="d-none d-md-inline">
                {userName}
              </span>
            </CDropdownToggle>

            <CDropdownMenu placement="bottom-end">

              {/* User Information */}
              <CDropdownItem disabled>
                <strong>{userName}</strong>

                <div className="small text-body-secondary">
                  {userEmail}
                </div>

                <div className="small text-primary mt-1">
                  Administrator
                </div>
              </CDropdownItem>

              <CDropdownDivider />

              {/* Profile */}
              <CDropdownItem href="#profile">
                <CIcon icon={cilUser} className="me-2" />
                My Profile
              </CDropdownItem>

              {/* Settings */}
              <CDropdownItem href="#settings">
                <CIcon icon={cilSettings} className="me-2" />
                Settings
              </CDropdownItem>

              <CDropdownDivider />

              {/* Logout */}
              <CDropdownItem
                onClick={handleLogout}
                className="text-danger"
              >
                <CIcon
                  icon={cilAccountLogout}
                  className="me-2"
                />
                Logout
              </CDropdownItem>

            </CDropdownMenu>
          </CDropdown>

        </CHeaderNav>
      </CContainer>
    </CHeader>
  )
}

export default AppHeader