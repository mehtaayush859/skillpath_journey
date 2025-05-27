const express = require("express");
const router = express.Router();
const friendController = require("../controllers/friendController");
const authenticate = require("../middleware/authMiddleware");

router.post("/request", authenticate, friendController.sendRequest);
router.post("/respond", authenticate, friendController.respondRequest);
router.get("/", authenticate, friendController.getMyFriends);

module.exports = router;
