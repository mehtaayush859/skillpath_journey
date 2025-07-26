const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");
const authenticate = require("../middleware/authMiddleware");

router.get("/overview", authenticate, reportController.getOverviewReport);

module.exports = router;
