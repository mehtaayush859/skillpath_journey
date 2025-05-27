const Tag = require("../models/Tag");
const logActivity = require("../utils/logActivity");

exports.createTag = async (req, res) => {
  try {
    const { name, color } = req.body;
    const tag = new Tag({ userId: req.user.id, name: name.toLowerCase(), color });
    await tag.save();
    await logActivity({
        userId: req.user.id,
        action: "create_tag",
        targetType: "Tag",
        targetId: user.id,
        description: `Created Tag + ${tag.name}`
    });
    res.status(201).json(tag);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyTags = async (req, res) => {
  try {
    const tags = await Tag.find({ userId: req.user.id }).sort({ name: 1 });
    res.status(200).json(tags);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
