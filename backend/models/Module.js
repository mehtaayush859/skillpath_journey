const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
  title: String,
  resources: [String],  // can be links
  notes: { type: String, default: "" },
  dueDate: { type: Date, default: null },
  isPublic: { type: Boolean, default: false },
  dependsOn: [{ type: mongoose.Schema.Types.ObjectId, ref: "Module" }],
  completed: { type: Boolean, default: false },
  completedAt: { type: Date, default: null },
  goalId: { type: mongoose.Schema.Types.ObjectId, ref: "Goal" },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null }

});

module.exports = mongoose.model("Module", moduleSchema);
