const Bookmark = require("../models/Bookmark");
const logActivity = require("../utils/logActivity");

exports.addBookmark = async (req, res) => {
  try {
    const { moduleId } = req.body;

    const bookmark = new Bookmark({
      userId: req.user.id,
      moduleId
    });
    await bookmark.save();
    await logActivity({
      userId: req.user.id,
      action: "bookmark_module",
      targetType: "Module",
      targetId: moduleId,
      description: `Module Bookmarked`
    })
    res.status(201).json({ message: "Module bookmarked", bookmark });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ userId: req.user.id }).populate("moduleId");
    res.status(200).json(bookmarks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeBookmark = async (req, res) => {
  try {
    await Bookmark.findOneAndDelete({
      userId: req.user.id,
      moduleId: req.params.moduleId
    });
    await logActivity({
      userId: req.user.id,
      action: "unbookmark_module",
      targetType: "Module",
      targetId: req.params.moduleId,
      description: `Removed module bookmark`
    })
    res.status(200).json({ message: "Bookmark removed" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
