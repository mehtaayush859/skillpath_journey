const Goal = require("../models/Goal");
const Module = require("../models/Module");
const Journal = require("../models/Journal");

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    const threeDaysAhead = new Date();
    threeDaysAhead.setDate(today.getDate() + 3);

    // Goals
    const goals = await Goal.find({ createdBy: userId, isDeleted: false });
    const completedGoals = goals.filter(goal => goal.completion === 100);

    // Modules
    const goalIds = goals.map(g => g._id);
    const modules = await Module.find({ goalId: { $in: goalIds }, isDeleted: false });
    const completedModules = modules.filter(mod => mod.completed);

    // Upcoming Modules (due in next 3 days)
    const upcomingModules = modules
      .filter(mod => !mod.completed && mod.dueDate && new Date(mod.dueDate) <= threeDaysAhead)
      .slice(0, 5);

    // Last 3 journal entries
    const journals = await Journal.find({ userId }).sort({ date: -1 }).limit(3);

    // Streak (naive count for now)
    const streakDates = await Journal.find({ userId }).distinct("date");
    const streak = calculateStreak(streakDates.map(d => new Date(d)));

    res.status(200).json({
      goals: {
        total: goals.length,
        completed: completedGoals.length,
        percent: goals.length ? Math.round((completedGoals.length / goals.length) * 100) : 0
      },
      modules: {
        total: modules.length,
        completed: completedModules.length,
        percent: modules.length ? Math.round((completedModules.length / modules.length) * 100) : 0
      },
      upcomingModules,
      recentJournals: journals,
      streak
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Simple streak calculation
function calculateStreak(dates) {
  const sorted = dates.sort((a, b) => b - a);
  let streak = 0;
  let current = new Date();

  for (const date of sorted) {
    const diff = Math.floor((current - new Date(date)) / (1000 * 60 * 60 * 24));
    if (diff === 0) {
      streak++;
    } else if (diff === 1) {
      streak++;
      current.setDate(current.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
