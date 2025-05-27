const express = require("express");
const router = express.Router();
const reminderController = require("../controllers/reminderController");
const authenticate = require("../middleware/authMiddleware");

router.get("/upcoming", authenticate, reminderController.getUpcomingReminders);

module.exports = router;
