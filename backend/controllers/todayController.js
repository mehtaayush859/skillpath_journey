const Module = require("../models/Module");
const Journal = require("../models/Journal");
const Goal = require("../models/Goal");

exports.getTodayView = async (req, res) => {
  try {
    const userId = req.user.id;

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    // Get modules due today
    const userGoals = await Goal.find({ createdBy: userId }, "_id");
    const goalIds = userGoals.map(g => g._id);

    const modulesDueToday = await Module.find({
      goalId: { $in: goalIds },
      completed: false,
      dueDate: { $gte: startOfToday, $lte: endOfToday }
    });

    // Check for today's journal entry
    const todayJournal = await Journal.findOne({
      userId,
      date: { $gte: startOfToday, $lte: endOfToday }
    });

    // Check streak status
    const streakDates = await Journal.find({ userId }).distinct("date");
    const streak = calculateStreak(streakDates.map(d => new Date(d)));

    res.status(200).json({
      date: startOfToday.toISOString().split("T")[0],
      modulesDueToday,
      journalWritten: !!todayJournal,
      streak,
      message: streak === 0
        ? "Start your streak by completing a module or writing a journal!"
        : `🔥 You're on a ${streak}-day streak! Keep it up!`
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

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
