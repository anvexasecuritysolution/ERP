import { useEffect, useState } from "react";
import {
  CAlert,
  CBadge,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CFormSelect,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from "@coreui/react";

import {
  getAdminUsers,
  updateUserRole,
} from "../../services/api.js";

const Users = () => {
  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let currentUser = null;

  try {
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    currentUser = null;
  }

  const isSuperadmin = currentUser?.role === "superadmin";

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminUsers();

      setUsers(data.users);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      setError("");
      setSuccess("");

      await updateUserRole(userId, newRole);

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user._id === userId
            ? { ...user, role: newRole }
            : user
        )
      );

      setSuccess("User role updated successfully.");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="p-4">
      <div className="mb-4">
        <h2 className="text-2xl font-bold">User Management</h2>

        <p className="text-gray-500">
          Manage registered users and their roles.
        </p>
      </div>

      {error && (
        <CAlert color="danger" dismissible onClose={() => setError("")}>
          {error}
        </CAlert>
      )}

      {success && (
        <CAlert
          color="success"
          dismissible
          onClose={() => setSuccess("")}
        >
          {success}
        </CAlert>
      )}

      <CCard>
        <CCardHeader className="flex items-center justify-between">
          <strong>Registered Users</strong>

          <CButton
            color="primary"
            size="sm"
            onClick={fetchUsers}
            disabled={loading}
          >
            Refresh
          </CButton>
        </CCardHeader>

        <CCardBody>
          {loading ? (
            <div className="flex justify-center p-5">
              <CSpinner color="primary" />
            </div>
          ) : users.length === 0 ? (
            <p className="text-center text-gray-500">
              No users found.
            </p>
          ) : (
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Name</CTableHeaderCell>
                  <CTableHeaderCell>Email</CTableHeaderCell>
                  <CTableHeaderCell>Role</CTableHeaderCell>
                  {isSuperadmin && (
                    <CTableHeaderCell>Change Role</CTableHeaderCell>
                  )}
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {users.map((user) => (
                  <CTableRow key={user._id}>
                    <CTableDataCell>
                      {user.name}
                    </CTableDataCell>

                    <CTableDataCell>
                      {user.email}
                    </CTableDataCell>

                    <CTableDataCell>
                      <CBadge
                        color={
                          user.role === "admin"
                            ? "success"
                            : "secondary"
                        }
                      >
                        {user.role}
                      </CBadge>
                    </CTableDataCell>

                    {isSuperadmin && (
                      <CTableDataCell>
                        <CFormSelect
                          size="sm"
                          value={user.role}
                          onChange={(event) =>
                            handleRoleChange(
                              user._id,
                              event.target.value
                            )
                          }
                          disabled={
                            user.role === "superadmin"
                          }
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </CFormSelect>
                      </CTableDataCell>
                    )}
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          )}
        </CCardBody>
      </CCard>
    </div>
  );
};

export default Users;