const Module = require("../models/Module");
const Goal = require("../models/Goal");

exports.getPublicModule = async (req, res) => {
  try {
    const module = await Module.findOne({
      _id: req.params.id,
      isPublic: true,
    });

    if (!module) {
      return res.status(404).json({ error: "Module not found or not public" });
    }

    const goal = await Goal.findById(module.goalId).select("title");

    res.status(200).json({
      module,
      goalTitle: goal ? goal.title : null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
