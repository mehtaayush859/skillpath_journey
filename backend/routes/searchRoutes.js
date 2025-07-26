const express = require("express");
const router = express.Router();
const searchController = require("../controllers/searchController");
const authenticate = require("../middleware/authMiddleware");

/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Search goals or modules by keyword
 *     tags: [Search]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: type
 *         in: query
 *         required: true
 *         description: Type of search (goal or module)
 *         schema:
 *           type: string
 *           enum: [goal, module]
 *       - name: q
 *         in: query
 *         required: true
 *         description: Search keyword
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of matched results
 */
router.get("/", authenticate, searchController.search);

module.exports = router;
