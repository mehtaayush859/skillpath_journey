const express = require("express");
const router = express.Router();
const journalController = require("../controllers/journalController");
const authenticate = require("../middleware/authMiddleware");

router.post("/", authenticate, journalController.addJournal);
router.get("/", authenticate, journalController.getMyJournals);

module.exports = router;
