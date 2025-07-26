const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  link: { type: String, required: true },
  type: { type: String, enum: ["article", "video", "course", "github", "other"], default: "other" },
  tags: [String],
  description: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Resource", resourceSchema);
