const Module = require("../models/Module");
const Goal = require("../models/Goal");

const updateGoalCompletion = async (goalId) => {
  const modules = await Module.find({ goalId });
  if (modules.length === 0) return;

  const allCompleted = modules.every((m) => m.completed === true);

  const update = { isCompleted: allCompleted };
  if (allCompleted) {
    update.completedAt = new Date();
  } else {
    update.completedAt = null;
  }

  await Goal.findByIdAndUpdate(goalId, update);
};
