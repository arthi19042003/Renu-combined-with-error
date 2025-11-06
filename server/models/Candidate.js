// server/models/Candidate.js
const mongoose = require("mongoose");

const CandidateSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  position: String,
  agency: String,
  recruiter: String,
  status: {
    type: String,
    enum: [
      "Submitted",
      "Under Review",
      "Phone Screen Scheduled",
      "Shortlisted",
      "Rejected",
      "Onsite Scheduled",
      "Hired",
    ],
    default: "Submitted",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Candidate", CandidateSchema);
