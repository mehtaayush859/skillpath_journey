const User = require("../models/User");
const Goal = require("../models/Goal");
const Module = require("../models/Module");

exports.getPublicProfile = async (req, res) => {
  try {
    const username = req.params.username;

    const user = await User.findOne({ username }).select("name _id");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const goals = await Goal.find({ createdBy: user._id }).sort({ createdAt: -1 });
    const goalIds = goals.map(goal => goal._id);
    const modules = await Module.find({ goalId: { $in: goalIds } });

    const goalsWithModules = goals.map(goal => {
      const relatedModules = modules.filter(m => m.goalId.toString() === goal._id.toString());
      return { ...goal._doc, modules: relatedModules };
    });

    res.status(200).json({
      name: user.name,
      username: username,
      totalGoals: goals.length,
      goals: goalsWithModules,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

