const express = require("express");
const router = express.Router();
const Position = require("../models/Position");

// ===========================
// @route   GET /api/positions
// @desc    Get all positions
// @access  Public (or use auth middleware if needed)
// ===========================
router.get("/", async (req, res) => {
  try {
    const positions = await Position.find();
    res.json(positions);
  } catch (error) {
    console.error("❌ Error fetching positions:", error.message);
    res.status(500).json({ message: "Server error while fetching positions" });
  }
});

// ===========================
// @route   POST /api/positions
// @desc    Create a new position
// @access  Public (or protected)
// ===========================
router.post("/", async (req, res) => {
  try {
    const { title, openings, status } = req.body;

    if (!title || openings == null) {
      return res.status(400).json({ message: "Title and openings are required" });
    }

    const newPosition = new Position({
      title,
      openings,
      status: status || "Active",
    });

    const savedPosition = await newPosition.save();
    res.status(201).json(savedPosition);
  } catch (error) {
    console.error("❌ Error creating position:", error.message);
    res.status(500).json({ message: "Server error while creating position" });
  }
});

module.exports = router;
