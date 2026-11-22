import { useEffect, useState } from "react";
import { getAdminDashboard } from "../../services/api.js";
const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await getAdminDashboard();
        setDashboardData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Anvexa Admin Dashboard
      </h1>

      <p className="mt-4">
        {dashboardData?.message}
      </p>

      <div className="mt-4 rounded-lg border p-4">
        <h2 className="font-semibold">Logged-in User</h2>

        <p>Name: {dashboardData?.user?.name}</p>
        <p>Email: {dashboardData?.user?.email}</p>
        <p>Role: {dashboardData?.user?.role}</p>
      </div>
    </div>
  );
};

export default Dashboard;