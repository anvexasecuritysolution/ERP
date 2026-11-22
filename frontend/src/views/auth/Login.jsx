import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CRow,
  CAlert,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import {
  cilShieldAlt,
  cilEnvelopeClosed,
  cilLockLocked,
} from '@coreui/icons'

const Login = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        },
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to sign in.')
      }

      if (data.user?.role !== 'admin') {
        throw new Error('Administrator access is required.')
      }

      const storage = rememberMe ? localStorage : sessionStorage

      // Clear previous sessions from both storage locations.
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')

      storage.setItem('token', data.token)
      storage.setItem('user', JSON.stringify(data.user))

      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to the server. Please try again.'
          : err.message,
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8} lg={6} xl={5}>

            <div className="d-flex flex-column gap-4">

              {/* Anvexa Branding */}
              <div className="text-center">
                <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                  <CIcon
                    icon={cilShieldAlt}
                    size="3xl"
                    className="text-primary"
                  />

                  <span className="fs-2 fw-bold">
                    ANVEXA
                  </span>
                </div>

                <div className="text-body-secondary">
                  Cybersecurity Management Portal
                </div>
              </div>

              {/* Login Card */}
              <CCard className="p-4">
                <CCardBody className="d-flex flex-column gap-4">

                  <div className="text-center">
                    <h2 className="h4 mb-2">
                      Welcome back
                    </h2>

                    <p className="text-body-secondary mb-0">
                      Sign in to your administrator account.
                    </p>
                  </div>

                  {error && (
                    <CAlert
                      color="danger"
                      dismissible
                      onClose={() => setError('')}
                    >
                      {error}
                    </CAlert>
                  )}

                  <CForm onSubmit={handleSubmit} className="row gy-3">

                    {/* Email */}
                    <CCol xs={12}>
                      <CFormLabel htmlFor="email">
                        Email address
                      </CFormLabel>

                      <CInputGroup>
                        <CInputGroupText>
                          <CIcon icon={cilEnvelopeClosed} />
                        </CInputGroupText>

                        <CFormInput
                          id="email"
                          name="email"
                          type="email"
                          placeholder="your@email.com"
                          autoComplete="username"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </CInputGroup>
                    </CCol>

                    {/* Password */}
                    <CCol xs={12}>
                      <CFormLabel htmlFor="password">
                        Password
                      </CFormLabel>

                      <CInputGroup>
                        <CInputGroupText>
                          <CIcon icon={cilLockLocked} />
                        </CInputGroupText>

                        <CFormInput
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          autoComplete="current-password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                        />

                        <CInputGroupText className="p-0">
                          <CButton
                            type="button"
                            color="light"
                            className="border-0 rounded-0"
                            onClick={() => setShowPassword((value) => !value)}
                            aria-label={
                              showPassword
                                ? 'Hide password'
                                : 'Show password'
                            }
                          >
                            {showPassword ? 'Hide' : 'Show'}
                          </CButton>
                        </CInputGroupText>
                      </CInputGroup>
                    </CCol>

                    {/* Remember Me */}
                    <CCol xs={12}>
                      <CFormCheck
                        id="rememberMe"
                        label="Remember me on this device"
                        checked={rememberMe}
                        onChange={(event) =>
                          setRememberMe(event.target.checked)
                        }
                      />
                    </CCol>

                    {/* Submit */}
                    <CCol xs={12}>
                      <CButton
                        color="primary"
                        type="submit"
                        className="w-100 py-2"
                        disabled={loading}
                      >
                        {loading ? 'Signing in...' : 'Sign In'}
                      </CButton>
                    </CCol>

                  </CForm>

                  <div className="border-top pt-3 text-center">
                    <small className="text-body-secondary">
                      <CIcon
                        icon={cilShieldAlt}
                        className="me-1"
                      />
                      Restricted access · Authorized administrators only
                    </small>
                  </div>

                </CCardBody>
              </CCard>

              {/* Footer */}
              <div className="text-center text-body-secondary small">
                &copy; {new Date().getFullYear()} Anvexa Security Platform
              </div>

            </div>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login

