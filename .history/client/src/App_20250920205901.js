import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  return (
    <Router>
      <div className="container mt-5">
        <nav className="mb-3">
          <Link to="/register" className="btn btn-primary me-2">Register</Link>
          <Link to="/login" className="btn btn-success me-2">Login</Link>
          <Link to="/forgot-password" className="btn btn-warning">Forgot Password</Link>
        </nav>

        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
