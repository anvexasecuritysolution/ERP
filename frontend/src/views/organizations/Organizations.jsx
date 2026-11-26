import { useEffect, useState } from "react";

import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CForm,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CAlert,
  CSpinner,
} from "@coreui/react";

import {
  getOrganizations,
  createOrganization,
} from "../../services/api.js";

function Organizations() {
  const [organizations, setOrganizations] = useState([]);

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    organizationName: "",
    organizationEmail: "",
    phone: "",
    address: "",
    adminName: "",
    adminEmail: "",
    adminPassword: "",
  });

  // Fetch organizations
  const fetchOrganizations = async () => {
    try {
      setLoading(true);

      const data = await getOrganizations();

      setOrganizations(data.organizations || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create organization
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setCreating(true);

    try {
      const data = await createOrganization(formData);

      setMessage(data.message);

      setFormData({
        organizationName: "",
        organizationEmail: "",
        phone: "",
        address: "",
        adminName: "",
        adminEmail: "",
        adminPassword: "",
      });

      setShowForm(false);

      await fetchOrganizations();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="p-4">

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3>Organizations</h3>
          <p className="text-body-secondary">
            Manage organizations registered on Anvexa.
          </p>
        </div>

        <CButton
          color="primary"
          onClick={() => {
            setShowForm(!showForm);
            setError("");
            setMessage("");
          }}
        >
          {showForm ? "Cancel" : "+ Create Organization"}
        </CButton>
      </div>

      {/* Messages */}
      {message && (
        <CAlert color="success" dismissible onClose={() => setMessage("")}>
          {message}
        </CAlert>
      )}

      {error && (
        <CAlert color="danger" dismissible onClose={() => setError("")}>
          {error}
        </CAlert>
      )}

      {/* Create Organization Form */}
      {showForm && (
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Create Organization</strong>
          </CCardHeader>

          <CCardBody>
            <CForm onSubmit={handleSubmit}>

              <h5 className="mb-3">Organization Details</h5>

              <div className="mb-3">
                <CFormLabel>Organization Name</CFormLabel>
                <CFormInput
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleChange}
                  placeholder="ABC Technologies"
                  required
                />
              </div>

              <div className="mb-3">
                <CFormLabel>Organization Email</CFormLabel>
                <CFormInput
                  type="email"
                  name="organizationEmail"
                  value={formData.organizationEmail}
                  onChange={handleChange}
                  placeholder="contact@abc.com"
                  required
                />
              </div>

              <div className="mb-3">
                <CFormLabel>Phone</CFormLabel>
                <CFormInput
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                />
              </div>

              <div className="mb-4">
                <CFormLabel>Address</CFormLabel>
                <CFormInput
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Jaipur, Rajasthan"
                />
              </div>

              <hr />

              <h5 className="mb-3">First Admin Details</h5>

              <div className="mb-3">
                <CFormLabel>Admin Name</CFormLabel>
                <CFormInput
                  name="adminName"
                  value={formData.adminName}
                  onChange={handleChange}
                  placeholder="Admin name"
                  required
                />
              </div>

              <div className="mb-3">
                <CFormLabel>Admin Email</CFormLabel>
                <CFormInput
                  type="email"
                  name="adminEmail"
                  value={formData.adminEmail}
                  onChange={handleChange}
                  placeholder="admin@abc.com"
                  required
                />
              </div>

              <div className="mb-4">
                <CFormLabel>Temporary Password</CFormLabel>
                <CFormInput
                  type="password"
                  name="adminPassword"
                  value={formData.adminPassword}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  minLength={8}
                  required
                />
              </div>

              <CButton
                type="submit"
                color="primary"
                disabled={creating}
              >
                {creating ? "Creating..." : "Create Organization"}
              </CButton>

            </CForm>
          </CCardBody>
        </CCard>
      )}

      {/* Organizations Table */}
      <CCard>
        <CCardHeader>
          <strong>All Organizations</strong>
        </CCardHeader>

        <CCardBody>
          {loading ? (
            <div className="text-center p-4">
              <CSpinner />
            </div>
          ) : organizations.length === 0 ? (
            <p className="text-center text-body-secondary">
              No organizations found.
            </p>
          ) : (
            <CTable responsive hover>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Name</CTableHeaderCell>
                  <CTableHeaderCell>Email</CTableHeaderCell>
                  <CTableHeaderCell>Phone</CTableHeaderCell>
                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell>Created</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {organizations.map((org) => (
                  <CTableRow key={org._id}>
                    <CTableDataCell>
                      {org.name}
                    </CTableDataCell>

                    <CTableDataCell>
                      {org.email}
                    </CTableDataCell>

                    <CTableDataCell>
                      {org.phone || "-"}
                    </CTableDataCell>

                    <CTableDataCell>
                      <span
                        className={
                          org.status === "active"
                            ? "text-success"
                            : "text-danger"
                        }
                      >
                        {org.status}
                      </span>
                    </CTableDataCell>

                    <CTableDataCell>
                      {new Date(org.createdAt).toLocaleDateString()}
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          )}
        </CCardBody>
      </CCard>

    </div>
  );
}

export default Organizations;