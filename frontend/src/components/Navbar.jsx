
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("smartCityUser") || "null")
  );

  useEffect(() => {
    const updateUser = () => {
      setUser(JSON.parse(localStorage.getItem("smartCityUser") || "null"));
    };

    window.addEventListener("smartCityUserChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("smartCityUserChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("smartCityUser");
    setUser(null);
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        🏙️ SmartCity
      </Link>

      <nav className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/complaints">Complaints</NavLink>

        {user && <NavLink to="/dashboard">Dashboard</NavLink>}

        {user?.role === "admin" && (
          <>
            <NavLink to="/admin">Admin Dashboard</NavLink>
            <NavLink to="/admin/services">Manage Services</NavLink>
          </>
        )}
      </nav>

      <div className="navbar-buttons">
        {user ? (
          <>
            <span className="navbar-welcome">
              Hi, {user.name}
            </span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/register" className="register-btn">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;



