const User = require("../models/User");
const Goal = require("../models/Goal");
const Module = require("../models/Module");
const Journal = require("../models/Journal");

exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({}, "_id name username");

    const leaderboard = [];

    for (const user of users) {
      const goals = await Goal.find({ createdBy: user._id });
      const goalIds = goals.map(g => g._id);

      const modules = await Module.find({
        goalId: { $in: goalIds },
        completed: true
      });

      const completedModules = modules.length;

      const streakDates = await Journal.find({ userId: user._id }).distinct("date");
      const streak = calculateStreak(streakDates.map(d => new Date(d)));

      leaderboard.push({
        userId: user._id,
        name: user.name,
        username: user.username,
        completedModules,
        streak,
        points: completedModules * 10 + streak * 5
      });
    }

    // Sort by points descending
    leaderboard.sort((a, b) => b.points - a.points);

    res.status(200).json(leaderboard);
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
