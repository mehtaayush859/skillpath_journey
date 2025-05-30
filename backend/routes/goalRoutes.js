const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const goalController = require("../controllers/goalController");
const authenticate = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

router.post(
  "/",
  authenticate,
  [
    body("title").notEmpty().withMessage("Goal title is required"),
    body("description").optional().isString(),
    body("tags").optional().isArray(),
  ],
  validate,
  goalController.createGoal
);
/**
 * @swagger
 * /api/goals:
 *   get:
 *     summary: Get all goals for the authenticated user
 *     tags: [Goals]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of goals
 */
router.get("/", authenticate, goalController.getGoals);
router.get("/:id", authenticate, goalController.getGoalById);
router.put("/:id", authenticate, goalController.updateGoal);
router.delete("/:id", authenticate, goalController.deleteGoal);
router.put("/:id/toggle-complete", authenticate, goalController.toggleGoalCompletion);
router.patch("/:id", authenticate, goalController.partialUpdateGoal);



module.exports = router;
