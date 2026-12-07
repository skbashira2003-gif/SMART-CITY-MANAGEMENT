
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import Complaints from "./pages/Complaints";
import Admin from "./pages/Admin";
import AdminServices from "./pages/AdminServices";


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/services" element={<Services />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/services" element={<AdminServices />} />
          </Routes>
        </main>

        <footer>
          © 2026 Smart City Management System
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;



