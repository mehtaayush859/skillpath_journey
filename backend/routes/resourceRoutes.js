const express = require("express");
const router = express.Router();
const resourceController = require("../controllers/resourceController");
const authenticate = require("../middleware/authMiddleware");

router.post("/", authenticate, resourceController.createResource);
router.get("/", authenticate, resourceController.getMyResources);

module.exports = router;