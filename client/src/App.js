// client/src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import "./App.css";

// ==================== Auth Pages ====================
import Login from "./pages/Login";
import EmployerLogin from "./pages/EmployerLogin";
import HiringManagerLogin from "./pages/HiringManagerLogin";
import Register from "./pages/Register";
import EmployerRegister from "./pages/EmployerRegister";
import HiringManagerRegister from "./pages/HiringManagerRegister";

// ==================== Candidate Pages ====================
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ResumeUpload from "./pages/ResumeUpload";
import InterviewDetails from "./pages/InterviewDetails";

// ==================== Employer Pages ====================
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import EmployerProfile from "./pages/EmployerProfile";

// ==================== Hiring Manager Pages ====================
import HiringManagerDashboard from "./pages/hiringManager/HiringManagerDashboard";
import Inbox from "./pages/hiringManager/Inbox";
import OpenPositions from "./pages/hiringManager/OpenPositions";
import CandidateDetails from "./pages/hiringManager/CandidateDetails";
import ScheduleInterview from "./pages/hiringManager/ScheduleInterview";
import Onboarding from "./pages/hiringManager/Onboarding";
import HiringReports from "./pages/hiringManager/HiringReports";

// ==================== Role-Based Dashboard Redirect ====================
function RoleBasedDashboard() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  const role = (user.role || user.userType || "").toLowerCase();

  if (role === "employer") return <Navigate to="/employer/dashboard" />;
  if (role === "hiringmanager") return <Navigate to="/hiring-manager/dashboard" />;
  return <Dashboard />; // candidate default
}

// ==================== Main App ====================
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />

          <Routes>
            {/* ==================== Public Routes ==================== */}
            <Route path="/login" element={<Login />} />
            <Route path="/login/employer" element={<EmployerLogin />} />
            <Route path="/login/hiring-manager" element={<HiringManagerLogin />} />

            <Route path="/register" element={<Register />} />
            <Route path="/register/employer" element={<EmployerRegister />} />
            <Route path="/register/hiring-manager" element={<HiringManagerRegister />} />

            {/* ==================== Role-Based Dashboard ==================== */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <RoleBasedDashboard />
                </PrivateRoute>
              }
            />

            {/* ==================== Candidate Routes ==================== */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="/resume"
              element={
                <PrivateRoute>
                  <ResumeUpload />
                </PrivateRoute>
              }
            />
            <Route
              path="/interviews"
              element={
                <PrivateRoute>
                  <InterviewDetails />
                </PrivateRoute>
              }
            />

            {/* ==================== Employer Routes ==================== */}
            <Route
              path="/employer/dashboard"
              element={
                <PrivateRoute>
                  <EmployerDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/employer/profile"
              element={
                <PrivateRoute>
                  <EmployerProfile />
                </PrivateRoute>
              }
            />

            {/* ==================== Hiring Manager Routes ==================== */}
            <Route
              path="/hiring-manager/dashboard"
              element={
                <PrivateRoute>
                  <HiringManagerDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/hiring-manager/inbox"
              element={
                <PrivateRoute>
                  <Inbox />
                </PrivateRoute>
              }
            />
            <Route
              path="/hiring-manager/open-positions"
              element={
                <PrivateRoute>
                  <OpenPositions />
                </PrivateRoute>
              }
            />
            <Route
              path="/hiring-manager/candidate/:id"
              element={
                <PrivateRoute>
                  <CandidateDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/hiring-manager/schedule"
              element={
                <PrivateRoute>
                  <ScheduleInterview />
                </PrivateRoute>
              }
            />
            <Route
              path="/hiring-manager/onboarding"
              element={
                <PrivateRoute>
                  <Onboarding />
                </PrivateRoute>
              }
            />
            <Route
              path="/hiring-manager/reports"
              element={
                <PrivateRoute>
                  <HiringReports />
                </PrivateRoute>
              }
            />

            {/* ==================== Default Redirect ==================== */}
            <Route path="/" element={<Navigate to="/login" />} />
            <Route
              path="*"
              element={
                <div style={{ textAlign: "center", marginTop: "120px" }}>
                  <h2 style={{ fontSize: "2rem", color: "#333" }}>⚠️ 404 - Page Not Found</h2>
                  <p style={{ marginBottom: "20px", color: "#666" }}>
                    The page you are looking for doesn’t exist.
                  </p>
                  <Link
                    to="/dashboard"
                    style={{ color: "#007bff", textDecoration: "none", fontWeight: "600" }}
                  >
                    ⬅ Go back to Dashboard
                  </Link>
                </div>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
