const Goal = require("../models/Goal");
const Module = require("../models/Module");

exports.getUserStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const goals = await Goal.find({ createdBy: userId });
    const goalIds = goals.map(g => g._id);
    const modules = await Module.find({ goalId: { $in: goalIds } });

    const completedGoals = goals.filter(g => g.isCompleted);
    const completedModules = modules.filter(m => m.completed);

    // Completion Rates
    const goalCompletionRate = goals.length ? Math.round((completedGoals.length / goals.length) * 100) : 0;
    const moduleCompletionRate = modules.length ? Math.round((completedModules.length / modules.length) * 100) : 0;

    // Average Goal Completion Time (in days)
    const goalTimes = completedGoals
      .filter(g => g.completedAt)
      .map(g => (new Date(g.completedAt) - new Date(g.createdAt)) / (1000 * 60 * 60 * 24)); // ms to days

    const avgGoalTime = goalTimes.length
      ? parseFloat((goalTimes.reduce((a, b) => a + b, 0) / goalTimes.length).toFixed(1))
      : 0;

    // Streak Calculation (based on module completion dates)
    const dateSet = new Set(
      completedModules
        .filter(m => m.completedAt)
        .map(m => new Date(m.completedAt).toISOString().slice(0, 10)) // get YYYY-MM-DD
    );

    let streak = 0;
    let currentDate = new Date();
    while (dateSet.has(currentDate.toISOString().slice(0, 10))) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    }

    res.status(200).json({
      totalGoals: goals.length,
      completedGoals: completedGoals.length,
      totalModules: modules.length,
      completedModules: completedModules.length,
      goalCompletionRate,
      moduleCompletionRate,
      averageGoalCompletionTimeDays: avgGoalTime,
      dailyStreakDays: streak
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
