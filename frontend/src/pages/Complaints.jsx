
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:5000/api/complaints/";

function Complaints() {
  const user = JSON.parse(
    localStorage.getItem("smartCityUser") || "null"
  );

  const [formData, setFormData] = useState({
    title: "",
    department: "",
    description: "",
    location: ""
  });

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Load only logged-in user's complaints
  const fetchComplaints = async () => {
    if (!user?.user_id) {
      setError("Please login to view your complaints.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}?user_id=${user.user_id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load complaints");
      }

      setComplaints(data);
      setError("");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit complaint
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.user_id) {
      setError("Please login first.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.user_id,
          title: formData.title,
          department: formData.department,
          description: formData.description,
          location: formData.location
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Complaint submission failed"
        );
      }

      alert("Complaint submitted successfully!");

      setFormData({
        title: "",
        department: "",
        description: "",
        location: ""
      });

      await fetchComplaints();

    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="complaints-container">

      <div className="complaints-heading">
        <h1>Complaint Management</h1>
        <p>
          Submit your city-related problems and track their status.
        </p>
      </div>

      {!user?.user_id ? (
        <p className="service-error">
          Please login to submit and view complaints.
        </p>
      ) : (
        <>
          <div className="complaint-form-card">
            <h2>Submit a Complaint</h2>

            <form onSubmit={handleSubmit}>

              <label>Complaint Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter complaint title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Select Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Choose Department</option>
                <option value="Water Department">
                  Water Department
                </option>
                <option value="Electricity Department">
                  Electricity Department
                </option>
                <option value="Municipal Department">
                  Municipal Department
                </option>
                <option value="Sanitation Department">
                  Sanitation Department
                </option>
                <option value="Electrical Department">
                  Electrical Department
                </option>
              </select>

              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter problem location"
                value={formData.location}
                onChange={handleChange}
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe your problem..."
                rows="5"
                value={formData.description}
                onChange={handleChange}
                required
              />

              <button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Complaint"}
              </button>

            </form>
          </div>

          <div className="complaint-list">
            <h2>My Complaints</h2>

            {error && (
              <p className="service-error">{error}</p>
            )}

            {loading ? (
              <p>Loading complaints...</p>
            ) : complaints.length === 0 ? (
              <p className="no-complaints">
                No complaints submitted yet.
              </p>
            ) : (
              complaints.map((complaint) => (
                <div
                  className="my-complaint-card"
                  key={complaint.complaint_id}
                >
                  <h3>{complaint.title}</h3>

                  <p>
                    <strong>Department:</strong>{" "}
                    {complaint.department}
                  </p>

                  <p>
                    <strong>Location:</strong>{" "}
                    {complaint.location || "Not specified"}
                  </p>

                  <p>
                    <strong>Description:</strong>{" "}
                    {complaint.description}
                  </p>

                  <span className="pending-status">
                    {complaint.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </>
      )}

    </div>
  );
}

export default Complaints;



