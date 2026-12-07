
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:5000";

function AdminServices() {
  const user = JSON.parse(localStorage.getItem("smartCityUser") || "null");

  const [services, setServices] = useState([]);
  const [serviceName, setServiceName] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("active");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user?.role === "admin") {
      fetchServices();
    }
  }, []);

  async function fetchServices() {
    try {
      const response = await fetch(`${API_URL}/api/services/`);
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Could not load services");

      setServices(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  function resetForm() {
    setServiceName("");
    setDescription("");
    setDepartment("");
    setStatus("active");
    setEditId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const serviceData = {
      service_name: serviceName,
      description,
      department,
      status
    };

    try {
      const url = editId
        ? `${API_URL}/api/services/${editId}`
        : `${API_URL}/api/services/`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(serviceData)
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Operation failed");

      setMessage(data.message);
      resetForm();
      fetchServices();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleEdit(service) {
    setEditId(service.service_id);
    setServiceName(service.service_name);
    setDescription(service.description || "");
    setDepartment(service.department || "");
    setStatus(service.status);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(serviceId) {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/services/${serviceId}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Delete failed");

      setMessage(data.message);
      fetchServices();

      if (editId === serviceId) resetForm();
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!user || user.role !== "admin") {
    return <h2 className="admin-message">Admin access only. Please login as admin.</h2>;
  }

  return (
    <div className="admin-services-container">
      <h1>Manage City Services</h1>
      <p className="admin-services-subtitle">
        Add, update and delete city services
      </p>

      <form className="service-form" onSubmit={handleSubmit}>
        <h2>{editId ? "Update Service" : "Add New Service"}</h2>

        <label>Service Name</label>
        <input
          type="text"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          placeholder="Enter service name"
          required
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter service description"
          rows="3"
        />

        <label>Department</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Enter department"
        />

        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <div className="service-form-buttons">
          <button type="submit">
            {editId ? "Update Service" : "Add Service"}
          </button>

          {editId && (
            <button type="button" className="cancel-btn" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {message && <p className="service-message">{message}</p>}

      <div className="services-table-section">
        <h2>All Services ({services.length})</h2>

        <div className="services-table-wrapper">
          <table className="services-admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Service</th>
                <th>Description</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {services.length === 0 ? (
                <tr>
                  <td colSpan="6">No services found</td>
                </tr>
              ) : (
                services.map((service) => (
                  <tr key={service.service_id}>
                    <td>{service.service_id}</td>
                    <td>{service.service_name}</td>
                    <td>{service.description}</td>
                    <td>{service.department}</td>
                    <td>
                      <span className={`service-status ${service.status}`}>
                        {service.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="edit-service-btn"
                        onClick={() => handleEdit(service)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-service-btn"
                        onClick={() => handleDelete(service.service_id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminServices;