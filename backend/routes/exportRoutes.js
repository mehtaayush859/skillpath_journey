const express = require("express");
const router = express.Router();
const exportController = require("../controllers/exportController");
const authenticate = require("../middleware/authMiddleware");

router.get("/", authenticate, exportController.exportData);

module.exports = router;
