import React, { useState, useEffect } from "react";
import api from "../api/axios"; // Configured axios instance
import "./Candidates.css";

const Candidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCandidates = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/candidates"); // Fetch candidates
        setCandidates(res.data);
      } catch (err) {
        console.error("Error fetching candidates:", err);
        setError("Failed to load candidates. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, []);

  // === Update candidate status via API ===
  const updateCandidateStatus = async (id, newStatus) => {
    try {
      const res = await api.put(`/candidates/${id}/status`, { status: newStatus });
      const updated = res.data.candidate;
      // Update UI
      setCandidates((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status: updated.status } : c))
      );
    } catch (err) {
      console.error("Error updating candidate:", err);
      alert("Failed to update candidate status.");
    }
  };

  const getStatusClass = (status) => {
    if (!status) return "applied";
    const s = status.toLowerCase();
    if (s === "rejected") return "rejected";
    if (s === "shortlisted" || s === "selected") return "shortlisted";
    if (s === "hired") return "hired";
    return "applied";
  };

  if (loading) return <div className="candidates-container"><p className="empty">Loading candidates...</p></div>;
  if (error) return <div className="candidates-container"><p className="error">{error}</p></div>;

  return (
    <div className="candidates-container">
      <h2>Candidates</h2>
      <p className="subtitle">Review, shortlist, or reject candidate profiles</p>

      {candidates.length === 0 ? (
        <p className="empty">No candidates found.</p>
      ) : (
        <table className="candidates-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((c) => (
              <tr key={c._id}>
                <td>{c.firstName ? `${c.firstName} ${c.lastName || ""}` : "N/A"}</td>
                <td>{c.email || "N/A"}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(c.status)}`}>
                    {c.status || "Applied"}
                  </span>
                </td>
                <td className="actions">
                  {c.status !== "Rejected" && c.status !== "Hired" && (
                    <>
                      <button
                        className="btn shortlist"
                        onClick={() => updateCandidateStatus(c._id, "Shortlisted")}
                        disabled={c.status === "Shortlisted"}
                      >
                        Shortlist
                      </button>
                      <button
                        className="btn reject"
                        onClick={() => updateCandidateStatus(c._id, "Rejected")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {(c.status === "Rejected" || c.status === "Hired") && (
                    <span>{c.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Candidates;
