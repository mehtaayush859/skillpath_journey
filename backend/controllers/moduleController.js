const Module = require("../models/Module");
const Goal = require("../models/Goal");
const { updateGoalCompletion } = require("../services/goalService");
const logActivity = require("../utils/logActivity")


exports.addModule = async (req, res) => {
  try {
    const { title, resources } = req.body;
    const module = new Module({
      title,
      resources,
      goalId: req.params.goalId,
    });
    await module.save();
    await logActivity({
      userId: req.user.id,
      action: "create_module",
      targetType: "Module",
      targetId: module._id,
      description: `Added module: ${module.title}`
    });
    await updateGoalCompletion(req.params.goalId);
    res.status(201).json(module);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getModulesByGoal = async (req, res) => {
  try {
    const modules = await Module.find({ goalId: req.params.goalId });
    res.status(200).json(modules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateModule = async (req, res) => {
  try {
    // Get the module first to access goalId (we need it later)
    const existingModule = await Module.findById(req.params.moduleId);
    if (!existingModule) {
      return res.status(404).json({ error: "Module not found" });
    }

    // Prepare updated fields
    const updateData = {
      ...req.body,
    };

    if (req.body.completed === true) {
      updateData.completedAt = new Date();
    } else if (req.body.completed === false) {
      updateData.completedAt = null;
    }

    const updated = await Module.findByIdAndUpdate(
      req.params.moduleId,
      updateData,
      { new: true }
    );
    
    await logActivity({
      userId: req.user.id,
      action: "update_module",
      targetType: "Module",
      targetId: req.params.moduleId,
      description: `Module Updated`
    });

    await updateGoalCompletion(existingModule.goalId);

    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.deleteModule = async (req, res) => {
  try {
    await Module.findByIdAndDelete(req.params.moduleId);
    await logActivity({
      userId: req.user.id,
      action: "delete_module",
      targetType: "Module",
      targetId: req.params.moduleId,
      description: `Module Deleted`
    });
    res.status(200).json({ message: "Module deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getDependencyTree = async (req, res) => {
  try {
    const visited = new Set();
    const graph = [];

    const traverse = async (moduleId) => {
      if (visited.has(moduleId)) return;
      visited.add(moduleId);

      const module = await Module.findById(moduleId).populate("dependsOn");
      if (!module) return;

      const entry = {
        _id: module._id,
        title: module.title,
        dependsOn: module.dependsOn.map(d => ({
          _id: d._id,
          title: d.title
        }))
      };

      graph.push(entry);

      for (const dep of module.dependsOn) {
        await traverse(dep._id.toString());
      }
    };

    await traverse(req.params.id);

    res.status(200).json(graph);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
