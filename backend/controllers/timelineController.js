const ActivityLog = require("../models/ActivityLog");

exports.getUserTimeline = async (req, res) => {
  try {
    const userId = req.user.id;

    const timeline = await ActivityLog.find({ userId })
      .sort({ createdAt: -1 })
      .limit(20) // latest 20 actions
      .select("action description targetType targetId createdAt")
      .lean();

    res.status(200).json(timeline);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
