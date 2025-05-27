const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authMiddleware");
const timelineController = require("../controllers/timelineController");

/**
 * @swagger
 * /api/timeline:
 *   get:
 *     summary: Get recent user activity feed
 *     tags: [Timeline]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Timeline of recent actions
 */
router.get("/", authenticate, timelineController.getUserTimeline);

module.exports = router;
