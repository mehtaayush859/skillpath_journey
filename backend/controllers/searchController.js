exports.search = async (req, res) => {
  try {
    const { type, q, page = 1, limit = 10 } = req.query;

    if (!q || !type || !["goal", "module"].includes(type)) {
      return res.status(400).json({ error: "Invalid search query or type" });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const query = {
      isDeleted: false,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } }
      ]
    };

    let results, total;

    if (type === "goal") {
      query.createdBy = req.user.id;
      total = await Goal.countDocuments(query);
      results = await Goal.find(query).skip(skip).limit(parseInt(limit));
    } else if (type === "module") {
      const goalIds = await Goal.find({ createdBy: req.user.id }).distinct("_id");
      query.goalId = { $in: goalIds };
      total = await Module.countDocuments(query);
      results = await Module.find(query).skip(skip).limit(parseInt(limit));
    }

    res.status(200).json({
      results,
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
