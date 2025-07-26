const Goal = require("../models/Goal");
const Module = require("../models/Module");
const logActivity = require("../utils/logActivity");

exports.createGoal = async (req, res) => {
  try {
    const { title, description, tags } = req.body;
    const goal = new Goal({
      title,
      description,
      tags,
      createdBy: req.user.id,
    });
    await goal.save();
    await logActivity({
      userId: req.user.id,
      action: "create_goal",
      targetType: "Goal",
      targetId: goal._id,
      description: `Created goal: ${goal.title}`
    });
    res.status(201).json(goal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getGoals = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const tags = req.query.tags ? req.query.tags.split(",") : [];

    // Build dynamic filter object
    const filter = { createdBy: req.user.id };

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (tags.length > 0) {
      filter.tags = { $in: tags };
    }

    const total = await Goal.countDocuments(filter);
    const goals = await Goal.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      goals,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getGoalById = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal || goal.createdBy.toString() !== req.user.id)
      return res.status(404).json({ error: "Goal not found" });
    res.status(200).json(goal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateGoal = async (req, res) => {
  try {
    const updated = await Goal.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      req.body,
      { new: true }
    );
    await logActivity({
      userId: req.user.id,
      action: "update_goal",
      targetType: "Goal",
      targetId: req.params.id,
      description: "Updated goal"
    });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteGoal = async (req, res) => {
  try {
    const confirm = req.query.confirm;
    if (confirm !== "yes") {
      return res.status(400).json({
        error: "Deletion not confirmed. Append ?confirm=yes to confirm deletion.",
      });
    }

    const goal = await Goal.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({ error: "Goal not found" });
    }

    // Delete related modules before deleting the goal
    await Module.deleteMany({ goalId: goal._id });

    // Now delete the goal
    await goal.deleteOne();
    await logActivity({
      userId: req.user.id,
      action: "delete_goal",
      targetType: "Goal",
      targetId: goal._id,
      description: `Deleted goal: + ${goal.title}`
    });

    res.status(200).json({ message: "Goal and associated modules deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

async function updateGoalCompletion(goalId) {
  const totalModules = await Module.countDocuments({ goalId });
  const completedModules = await Module.countDocuments({ goalId, completed: true });

  const goal = await Goal.findById(goalId);
  if (!goal) return;

  if (totalModules > 0 && totalModules === completedModules) {
    goal.isCompleted = true;
    goal.completedAt = new Date();
  } else {
    goal.isCompleted = false;
    goal.completedAt = null;
  }

  await goal.save();
}

exports.partialUpdateGoal = async (req, res) => {
  try {
    const updates = req.body;

    // Filter allowed fields
    const allowedUpdates = ['notes', 'dueDate', 'tags', 'title', 'description'];
    const isValid = Object.keys(updates).every((key) => allowedUpdates.includes(key));
    if (!isValid) {
      return res.status(400).json({ error: "Invalid update field(s)" });
    }

    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      updates,
      { new: true }
    );

    if (!goal) return res.status(404).json({ error: "Goal not found" });

    await updateGoalCompletion(goal._id);

    await logActivity({
      userId: req.user.id,
      action: "patch_goal",
      targetType: "Goal",
      targetId: goal._id,
      description: `Updated goal fields: ${Object.keys(updates).join(", ")}`,
    });

    res.status(200).json(goal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.toggleGoalCompletion = async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });
    if (!goal) return res.status(404).json({ error: "Goal not found" });

    goal.isCompleted = !goal.isCompleted;
    goal.completedAt = goal.isCompleted ? new Date() : null;

    await goal.save();
    await logActivity({
      userId: req.user.id,
      action: goal.isCompleted ? "complete_goal" : "uncomplete_goal",
      targetType: "Goal",
      targetId: goal._id,
      description: `Marked goal as ${goal.isCompleted ? "complete" : "incomplete"}`,
    });

    res.status(200).json(goal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


