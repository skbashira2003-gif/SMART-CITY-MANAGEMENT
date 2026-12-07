
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [services, setServices] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("smartCityUser") || "null");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [servicesResponse, complaintsResponse] = await Promise.all([
          fetch("http://127.0.0.1:5000/api/services/"),
          fetch("http://127.0.0.1:5000/api/complaints/")
        ]);

        if (!servicesResponse.ok || !complaintsResponse.ok) {
          throw new Error("Unable to load dashboard data");
        }

        const servicesData = await servicesResponse.json();
        const complaintsData = await complaintsResponse.json();

        setServices(servicesData);
        setComplaints(complaintsData);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pendingComplaints = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const stats = [
    {
      title: "Total Services",
      count: services.length,
      icon: "🏙️"
    },
    {
      title: "Registered Users",
      count: "—",
      icon: "👥"
    },
    {
      title: "Total Complaints",
      count: complaints.length,
      icon: "📢"
    },
    {
      title: "Pending Complaints",
      count: pendingComplaints,
      icon: "⏳"
    }
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-heading">
        <h1>Smart City Dashboard</h1>
        <p>Welcome to Smart City Management System</p>
      </div>

      <div className="dashboard-welcome">
        <h2>
          Welcome{user?.name ? `, ${user.name}` : ""}! 👋
        </h2>
        <p>
          Manage city services, submit complaints and help
          make your city smarter and better.
        </p>
      </div>

      <div className="dashboard-stats">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div className="stat-icon">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <h2>
                {loading ? "..." : item.count}
              </h2>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="dashboard-quick">
          <h2>Quick Actions</h2>

          <div className="quick-buttons">
            <Link to="/services">View Services</Link>
            <Link to="/complaints">Submit a Complaint</Link>
          </div>
        </div>
      </div>

      <div className="dashboard-recent">
        <h2>Recent Complaints</h2>

        {loading ? (
          <p>Loading complaints...</p>
        ) : complaints.length === 0 ? (
          <p>No complaints available.</p>
        ) : (
          complaints.slice(0, 5).map((complaint) => (
            <div
              className="my-complaint-card"
              key={complaint.complaint_id}
            >
              <h3>{complaint.title}</h3>
              <p>
                <strong>Department:</strong> {complaint.department}
              </p>
              <p>
                <strong>Location:</strong> {complaint.location || "Not specified"}
              </p>
              <span className="pending-status">
                {complaint.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;




