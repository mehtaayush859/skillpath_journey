const express = require("express");
const router = express.Router();
const tagController = require("../controllers/tagController");
const authenticate = require("../middleware/authMiddleware");

router.post("/", authenticate, tagController.createTag);
router.get("/", authenticate, tagController.getMyTags);

module.exports = router;
