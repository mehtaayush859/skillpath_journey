const ActivityLog = require("../models/ActivityLog");

const logActivity = async ({ userId, action, targetType, targetId, description }) => {
  try {
    const log = new ActivityLog({
      userId,
      action,
      targetType,
      targetId,
      description,
      isPublic: isPublic ?? false
    });
    await log.save();
  } catch (err) {
    console.error("Failed to log activity:", err.message);
  }
};

module.exports = logActivity;
