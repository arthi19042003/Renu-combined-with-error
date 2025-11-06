import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const userType = user?.userType || "candidate"; // default role

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Smart Submissions</h2>

      <p className="dashboard-subtitle">
        {userType === "hiringManager"
          ? "Manage positions, candidates, and hiring operations"
          : userType === "employer"
          ? "Manage your company, team, and interviews"
          : "Manage your profile, resume, and interviews"}
      </p>

      <div className="dashboard-grid">
        {/* ---------- Candidate Dashboard ---------- */}
        {userType === "candidate" && (
          <>
            <div className="dashboard-card">
              <h3>Profile</h3>
              <p>Manage your personal information and work experience</p>
              <Link to="/profile">
                <button className="purple-btn">Edit Profile</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Resume</h3>
              <p>Upload and manage your resume documents</p>
              <Link to="/resume">
                <button className="purple-btn">Manage Resume</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Interviews</h3>
              <p>Track your scheduled interviews and updates</p>
              <Link to="/interviews">
                <button className="purple-btn">View Interviews</button>
              </Link>
            </div>
          </>
        )}

        {/* ---------- Employer Dashboard ---------- */}
        {userType === "employer" && (
          <>
            <div className="dashboard-card">
              <h3>Employer Profile</h3>
              <p>Manage your company and recruiter details</p>
              <Link to="/employer/profile">
                <button className="purple-btn">View Profile</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Interview Management</h3>
              <p>Schedule and review candidate interviews</p>
              <Link to="/interviews">
                <button className="purple-btn">Manage Interviews</button>
              </Link>
            </div>
          </>
        )}

        {/* ---------- Hiring Manager Dashboard ---------- */}
        {userType === "hiringManager" && (
          <>
            <div className="dashboard-card">
              <h3>Inbox</h3>
              <p>View messages and candidate communications</p>
              <Link to="/hiring-manager/inbox">
                <button className="purple-btn">Open Inbox</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Open Positions</h3>
              <p>View and manage current job openings</p>
              <Link to="/hiring-manager/positions">
                <button className="purple-btn">View Positions</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Candidate Details</h3>
              <p>Review applicants and their interview feedback</p>
              <Link to="/hiring-manager/candidate/1">
                <button className="purple-btn">View Candidates</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Schedule Interviews</h3>
              <p>Plan and organize interviews with shortlisted candidates</p>
              <Link to="/hiring-manager/schedule">
                <button className="purple-btn">Schedule</button>
              </Link>
            </div>

            <div className="dashboard-card">
              <h3>Hiring Reports</h3>
              <p>View hiring statistics and progress reports</p>
              <Link to="/hiring-manager/reports">
                <button className="purple-btn">View Reports</button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
