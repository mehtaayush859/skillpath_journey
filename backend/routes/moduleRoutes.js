const express = require("express");
const router = express.Router();
const moduleController = require("../controllers/moduleController");
const authenticate = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { body } = require("express-validator");

router.post(
  "/:goalId",
  authenticate,
  [
    body("title").notEmpty().withMessage("Module title is required"),
    body("resources").optional().isArray(),
  ],
  validate,
  moduleController.addModule
);

router.get("/:goalId", authenticate, moduleController.getModulesByGoal);
router.put("/:moduleId", authenticate, moduleController.updateModule);
router.delete("/:moduleId", authenticate, moduleController.deleteModule);
router.get("/:id/dependency-tree", authenticate, moduleController.getDependencyTree);

module.exports = router;
