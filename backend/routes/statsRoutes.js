const express = require("express");
const router = express.Router();
const statsController = require("../controllers/statsController");
const authenticate = require("../middleware/authMiddleware");

router.get("/", authenticate, statsController.getUserStats);

module.exports = router;
