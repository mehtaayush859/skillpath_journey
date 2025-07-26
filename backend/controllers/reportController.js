const Goal = require("../models/Goal");
const Module = require("../models/Module");
const Resource = require("../models/Resource");

exports.getOverviewReport = async (req, res) => {
  try {
    const userId = req.user.id;

    // Basic Stats
    const totalGoals = await Goal.countDocuments({ createdBy: userId });
    const completedGoals = await Goal.countDocuments({ createdBy: userId, isCompleted: true });
    const totalModules = await Module.countDocuments({ goalId: { $in: await Goal.find({ createdBy: userId }).distinct("_id") } });
    const completedModules = await Module.countDocuments({ goalId: { $in: await Goal.find({ createdBy: userId }).distinct("_id") }, completed: true });

    // Top Tags (across goals/modules/resources)
    const goals = await Goal.find({ createdBy: userId });
    const modules = await Module.find({ goalId: { $in: goals.map(g => g._id) } });
    const resources = await Resource.find({ userId });

    const tagCounts = {};

    const allTags = [...goals, ...modules, ...resources].flatMap(item => item.tags || []);
    allTags.forEach(tag => {
      tag = tag.toLowerCase();
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });

    // Convert to sorted array
    const topTags = Object.entries(tagCounts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);

    res.status(200).json({
      stats: {
        totalGoals,
        completedGoals,
        totalModules,
        completedModules,
      },
      topTags
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
