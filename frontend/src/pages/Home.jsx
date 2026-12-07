
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <h1>Welcome to Smart City Management</h1>

      <p>
        A digital platform to manage city services,
        public complaints and citizen facilities.
      </p>

      <div className="hero-buttons">
        <Link to="/services">Explore Services</Link>
        <Link to="/register">Get Started</Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <h2>City Services</h2>
          <p>Access essential city services.</p>
        </div>

        <div className="feature-card">
          <h2>Complaints</h2>
          <p>Submit and track public complaints.</p>
        </div>

        <div className="feature-card">
          <h2>Dashboard</h2>
          <p>Manage your city activities.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

