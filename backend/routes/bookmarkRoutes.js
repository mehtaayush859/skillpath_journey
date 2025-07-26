const express = require("express");
const router = express.Router();
const bookmarkController = require("../controllers/bookmarkController");
const authenticate = require("../middleware/authMiddleware");

router.post("/", authenticate, bookmarkController.addBookmark);
router.get("/", authenticate, bookmarkController.getMyBookmarks);
router.delete("/:moduleId", authenticate, bookmarkController.removeBookmark);

module.exports = router;
