const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  tags: [String],
  completedAt: { type: Date, default: null },
  isCompleted: { type: Boolean, default: false },
  notes: { type: String, default: "" },
  dueDate: { type: Date, default: null },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null }

});

module.exports = mongoose.model("Goal", goalSchema);
