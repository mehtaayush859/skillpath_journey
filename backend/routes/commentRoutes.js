const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");
const authenticate = require("../middleware/authMiddleware");

router.post("/", authenticate, commentController.addComment);
router.get("/", commentController.getComments);

module.exports = router;
