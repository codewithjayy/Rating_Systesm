import { useEffect, useState } from "react";

import { getDashboardData } from "../../services/adminService";

import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

import Loading from "../../components/Loading";
const Dashboard = () => {
    const fetchDashboard = async () => {

    try {
      
      const data = await getDashboardData();

      setDashboard(data);
    } catch (error) {
      console.log(error);
    }
  };
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);


  useEffect(() => {
    fetchDashboard();
  }, []);


if (!dashboard) {
  return <Loading />;
}

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h1 className="mb-4">Admin Dashboard</h1>

        <div className="row">
          <div className="col-md-4">
            <div className="card p-3 shadow-sm text-center">
              <h4>Total Users</h4>

              <h2>{dashboard.totalUsers}</h2>

              <button
                onClick={() => navigate("/admin/users")}
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "7px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                View Users
              </button>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow-sm text-center">
              <h4>Total Stores</h4>

              <h2>{dashboard.totalStores}</h2>

              <button
                onClick={() => navigate("/admin/stores")}
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "7px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                View Stores
              </button>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow-sm text-center">
              <h4>Total Ratings</h4>

              <h2>{dashboard.totalRatings}</h2>

              <button
                onClick={() => navigate("/admin/ratings")}
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "7px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                View Ratings
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
