const Goal = require("../models/Goal");
const Module = require("../models/Module");

exports.getUpcomingReminders = async (req, res) => {
  try {
    const userId = req.user.id;
    const days = parseInt(req.query.days) || 3;

    const now = new Date();
    const endDate = new Date();
    endDate.setDate(now.getDate() + days);

    // Find goals with due dates in range
    const goals = await Goal.find({
      createdBy: userId,
      dueDate: { $gte: now, $lte: endDate },
    }).sort({ dueDate: 1 });

    const goalIds = goals.map(goal => goal._id);

    // Find modules with due dates in range (only from user's goals)
    const modules = await Module.find({
      goalId: { $in: goalIds },
      dueDate: { $gte: now, $lte: endDate },
    }).sort({ dueDate: 1 });

    res.status(200).json({
      rangeDays: days,
      upcomingGoals: goals,
      upcomingModules: modules,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
