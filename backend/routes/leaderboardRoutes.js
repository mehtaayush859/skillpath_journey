const express = require("express");
const router = express.Router();
const leaderboardController = require("../controllers/leaderboardController");
const authenticate = require("../middleware/authMiddleware");

/**
 * @swagger
 * /api/leaderboard:
 *   get:
 *     summary: Get global leaderboard sorted by points
 *     tags: [Leaderboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Leaderboard results
 */
router.get("/", authenticate, leaderboardController.getLeaderboard);

module.exports = router;
