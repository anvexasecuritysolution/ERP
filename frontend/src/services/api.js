const API_URL = "http://localhost:5000/api";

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