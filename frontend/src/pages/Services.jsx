
import { useEffect, useState } from "react";
import "./Services.css";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/services/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch services");
        }
        return response.json();
      })
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const getIcon = (name) => {
    const icons = {
      "Water Supply": "💧",
      Electricity: "⚡",
      "Road Maintenance": "🛣️",
      Sanitation: "🧹",
      "Street Lights": "💡",
    };

    return icons[name] || "🏙️";
  };

  if (loading) {
    return <h2 className="service-message">Loading services...</h2>;
  }

  if (error) {
    return <h2 className="service-error">{error}</h2>;
  }

  return (
    <div className="services-page">
      <div className="services-header">
        <h1>City Services</h1>
        <p>Explore and access essential city services.</p>
      </div>

      <div className="services-container">
        {services.length === 0 ? (
          <p>No services available.</p>
        ) : (
          services.map((service) => (
            <div className="service-card" key={service.service_id}>
              <div className="service-icon">
                {getIcon(service.service_name)}
              </div>

              <h2>{service.service_name}</h2>

              <p>{service.description}</p>

              <p className="service-department">
                <strong>Department:</strong>{" "}
                {service.department || "General"}
              </p>

              <span
                className={
                  service.status === "active"
                    ? "service-status active"
                    : "service-status inactive"
                }
              >
                {service.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Services;


