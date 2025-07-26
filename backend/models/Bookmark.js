const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  moduleId: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
  createdAt: { type: Date, default: Date.now }
});

bookmarkSchema.index({ userId: 1, moduleId: 1 }, { unique: true });

module.exports = mongoose.model("Bookmark", bookmarkSchema);
