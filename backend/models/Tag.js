const mongoose = require("mongoose");

const tagSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  color: { type: String, default: "#cccccc" }, // optional UI color
  createdAt: { type: Date, default: Date.now }
});

tagSchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Tag", tagSchema);
