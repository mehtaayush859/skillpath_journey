const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  action: { type: String, required: true }, // e.g., 'create_goal', 'delete_module'
  targetType: { type: String, required: true }, // e.g., 'Goal', 'Module'
  targetId: { type: mongoose.Schema.Types.ObjectId }, // optional
  description: { type: String }, // optional
  createdAt: { type: Date, default: Date.now },
  isPublic: { type: Boolean, default: false }
});

module.exports = mongoose.model("ActivityLog", activityLogSchema);
