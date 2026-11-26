const API_URL = "http://localhost:5000/api";

const getAuthToken = () =>
  localStorage.getItem("token") ||
  sessionStorage.getItem("token");

// Fetch organizations
export const getOrganizations = async () => {
  const response = await fetch(`${API_URL}/organizations`, {
    headers: {
      Authorization: `Bearer ${getAuthToken()}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch organizations");
  }

  return data;
};

// Create organization and first admin
export const createOrganization = async (organizationData) => {
  const response = await fetch(`${API_URL}/organizations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAuthToken()}`,
    },
    body: JSON.stringify(organizationData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create organization");
  }

  return data;
};

export const getAdminUsers = async () => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const response = await fetch(`${API_URL}/admin/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch users");
  }

  return data;
};

export const updateUserRole = async (userId, role) => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/admin/users/${userId}/role`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update user role");
  }

  return data;
};

export const getAdminDashboard = async () => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const response = await fetch(`${API_URL}/admin/dashboard`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch dashboard");
  }

  return data;
};