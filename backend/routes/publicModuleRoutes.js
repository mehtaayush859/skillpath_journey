const express = require("express");
const router = express.Router();
const publicModuleController = require("../controllers/publicModuleController");

router.get("/:id", publicModuleController.getPublicModule);

module.exports = router;
