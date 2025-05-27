const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authMiddleware");
const todayController = require("../controllers/todayController");

/**
 * @swagger
 * /api/today:
 *   get:
 *     summary: Get user's today view (modules due, journal, streak)
 *     tags: [Today]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Today's tasks and insights
 */
router.get("/", authenticate, todayController.getTodayView);

module.exports = router;
