
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:5000";

function Admin() {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("smartCityUser");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setMessage("Please login again.");
      }
    } else {
      setMessage("Please login to continue.");
    }
  }, []);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      setLoading(false);
      return;
    }

    fetchComplaints();
    fetchUsersCount();
  }, [user]);

  const fetchComplaints = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/complaints/?user_id=${user.user_id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load complaints");
      }

      setComplaints(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsersCount = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/admin/users/count?user_id=${user.user_id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load users count");
      }

      setTotalUsers(data.total_users ?? 0);
    } catch (error) {
      console.error("Users count error:", error);
    }
  };

  const updateStatus = async (complaintId, status) => {
    try {
      setMessage("");

      const response = await fetch(
        `${API_URL}/api/complaints/${complaintId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.user_id,
            status: status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      setMessage("Complaint status updated successfully!");
      fetchComplaints();
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!user) {
    return (
      <div className="admin-container">
        <h2>{message || "Please login to continue."}</h2>
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="admin-container">
        <h2>Access Denied</h2>
        <p>Only administrators can access this dashboard.</p>
      </div>
    );
  }

  const pendingCount = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const progressCount = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolvedCount = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (
    <div className="admin-container">
      <h1 className="admin-heading">Admin Dashboard</h1>

      <p>Welcome, {user.name}</p>

      {message && (
        <p className="admin-message">{message}</p>
      )}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Complaints</h3>
          <h2>{complaints.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>In Progress</h3>
          <h2>{progressCount}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Resolved</h3>
          <h2>{resolvedCount}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Registered Users</h3>
          <h2>{totalUsers}</h2>
        </div>
      </div>

      <section className="admin-table-section">
        <h2>Manage Complaints</h2>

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
                  <th>Title</th>
                  <th>Department</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint.complaint_id}>
                    <td>{complaint.complaint_id}</td>
                    <td>{complaint.title}</td>
                    <td>{complaint.department}</td>
                    <td>{complaint.location || "Not provided"}</td>
                    <td>{complaint.status}</td>

                    <td>
                      <select
                        value={complaint.status}
                        onChange={(e) =>
                          updateStatus(
                            complaint.complaint_id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Admin;


