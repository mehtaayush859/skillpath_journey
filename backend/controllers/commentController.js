const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  try {
    const { targetId, targetType, content, parentId } = req.body;

    if (!["Goal", "Module"].includes(targetType)) {
      return res.status(400).json({ error: "Invalid target type" });
    }

    const comment = new Comment({
      userId: req.user.id,
      targetId,
      targetType,
      content,
      parentId: parentId || null
    });

    await comment.save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const { targetId, targetType } = req.query;

    const comments = await Comment.find({ targetId, targetType })
      .sort({ createdAt: 1 })
      .populate("userId", "name username");

    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
