const Resource = require("../models/Resource");
const logActivity = require("../utils/logActivity");

exports.createResource = async (req, res) => {
  try {
    const { title, link, type, tags, description } = req.body;
    const resource = new Resource({
      userId: req.user.id,
      title,
      link,
      type,
      tags,
      description
    });
    await resource.save();
    await logActivity({
      userId: req.user.id,
      action: "create_resource",
      targetType: "Resource",
      targetId: resource._id,
      description: `Saved resource:: ${resource.title}`
    });
    res.status(201).json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(resources);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
