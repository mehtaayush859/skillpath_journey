const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Goal = require("../models/Goal");
const Module = require("../models/Module");
const authenticate = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/isAdmin");

// List all users
router.get("/users", authenticate, isAdmin, async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.status(200).json(users);
});

// Get all goals by all users
router.get("/goals", authenticate, isAdmin, async (req, res) => {
  const goals = await Goal.find().populate("createdBy", "name email");
  res.status(200).json(goals);
});

// Get all modules by all users
router.get("/modules", authenticate, isAdmin, async (req, res) => {
  const modules = await Module.find().populate("goalId", "title").sort({ createdAt: -1 });
  res.status(200).json(modules);
});

// Delete a user (hard delete)
router.delete("/users/:id", authenticate, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "User deleted" });
});

module.exports = router;
