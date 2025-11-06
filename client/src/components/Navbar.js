import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const role = (user?.userType || user?.role || "").toLowerCase();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Smart Submissions
        </Link>

        <div className="navbar-menu">
          {!user ? (
            <>
              {/* Generic login */}
              <Link to="/login" className="navbar-link">Login</Link>

              {/* Role-specific login links */}
              
              <Link to="/login/hiring-manager" className="navbar-link">Hiring Manager Login</Link>

              {/* Signup links */}
              <Link to="/register" className="navbar-link">Candidate Register</Link>
              <Link to="/register/employer" className="navbar-link">Employer Signup</Link>
              <Link to="/register/hiring-manager" className="navbar-link">Hiring Manager Signup</Link>
            </>
          ) : (
            <>
              {role === "employer" && (
                <>
                  <Link to="/employer/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/employer/profile" className="navbar-link">Profile</Link>
                  <Link to="/employer/jobs" className="navbar-link">Job Posts</Link>
                </>
              )}

              {role === "hiringmanager" && (
                <>
                  <Link to="/hiring-manager/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/hiring-manager/open-positions" className="navbar-link">Open Positions</Link>
                  <Link to="/hiring-manager/reports" className="navbar-link">Reports</Link>
                </>
              )}

              {role !== "employer" && role !== "hiringmanager" && (
                <>
                  <Link to="/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/profile" className="navbar-link">Profile</Link>
                  <Link to="/resume" className="navbar-link">Resume</Link>
                  <Link to="/interviews" className="navbar-link">Interviews</Link>
                </>
              )}

              <button onClick={handleLogout} className="navbar-btn">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
