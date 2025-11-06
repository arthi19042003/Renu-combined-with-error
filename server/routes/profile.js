const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

// =========================
// Get user profile
// =========================
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json({ success: true, user });
  } catch (error) {
    console.error("Get profile error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Update profile
// =========================
router.put("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.profile = {
      ...user.profile,
      ...req.body, // merge all updated fields
    };

    await user.save();
    res.json({ success: true, message: "Profile updated successfully", profile: user.profile });
  } catch (error) {
    console.error("Update profile error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Add experience
// =========================
router.post("/experience", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user.profile.experience) user.profile.experience = [];
    user.profile.experience.push(req.body);
    await user.save();
    res.json({ success: true, experience: user.profile.experience });
  } catch (error) {
    console.error("Add experience error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Update experience by ID
// =========================
router.put("/experience/:id", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const exp = user.profile.experience.id(req.params.id);
    if (!exp) return res.status(404).json({ success: false, message: "Experience not found" });

    Object.assign(exp, req.body);
    await user.save();
    res.json({ success: true, experience: user.profile.experience });
  } catch (error) {
    console.error("Update experience error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Delete experience by ID
// =========================
router.delete("/experience/:id", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    user.profile.experience.pull(req.params.id);
    await user.save();
    res.json({ success: true, experience: user.profile.experience });
  } catch (error) {
    console.error("Delete experience error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Add education
// =========================
router.post("/education", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user.profile.education) user.profile.education = [];
    user.profile.education.push(req.body);
    await user.save();
    res.json({ success: true, education: user.profile.education });
  } catch (error) {
    console.error("Add education error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Update education by ID
// =========================
router.put("/education/:id", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const edu = user.profile.education.id(req.params.id);
    if (!edu) return res.status(404).json({ success: false, message: "Education not found" });

    Object.assign(edu, req.body);
    await user.save();
    res.json({ success: true, education: user.profile.education });
  } catch (error) {
    console.error("Update education error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// =========================
// Delete education by ID
// =========================
router.delete("/education/:id", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    user.profile.education.pull(req.params.id);
    await user.save();
    res.json({ success: true, education: user.profile.education });
  } catch (error) {
    console.error("Delete education error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
