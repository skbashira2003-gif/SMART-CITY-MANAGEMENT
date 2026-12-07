
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const userData = JSON.parse(localStorage.getItem("user") || "null");
  const user = userData?.user || userData;

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }

    const fetchComplaints = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/complaints"
        );
        setComplaints(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        console.error("Complaints Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const updateStatus = async (id, status) => {
    alert("Status update API is not connected yet.");
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h2>Smart City Admin Panel</h2>
          <p>Administration Dashboard</p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      <main className="admin-content">
        <h1>Welcome, {user?.name || "Admin"}!</h1>
        <p>Manage citizen complaints and city activities.</p>

        <div className="admin-stats">
          <div><h3>Total Complaints</h3><h2>{complaints.length}</h2></div>
          <div><h3>Pending</h3><h2>{pending}</h2></div>
          <div><h3>Resolved</h3><h2>{resolved}</h2></div>
        </div>

        <h2>All Citizen Complaints</h2>

        {loading ? (
          <p>Loading complaints...</p>
        ) : complaints.length === 0 ? (
          <p>No complaints found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Citizen</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c, index) => (
                  <tr key={c.complaint_id || index}>
                    <td>{c.complaint_id || index + 1}</td>
                    <td>{c.citizen_name || "Citizen"}</td>
                    <td>{c.category || "General"}</td>
                    <td>{c.description || "—"}</td>
                    <td>
                      <select
                        value={c.status || "Pending"}
                        onChange={(e) =>
                          updateStatus(c.complaint_id, e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
