const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, required: true }, // can be goalId or moduleId
  targetType: { type: String, enum: ["Goal", "Module"], required: true },
  content: { type: String, required: true },
  parentId: { type: mongoose.Schema.Types.ObjectId, default: null }, // for replies
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Comment", commentSchema);
