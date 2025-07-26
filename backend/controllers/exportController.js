const Goal = require("../models/Goal");
const Module = require("../models/Module");
const Journal = require("../models/Journal");
const Resource = require("../models/Resource");
const { Parser } = require("json2csv");

exports.exportData = async (req, res) => {
  try {
    const userId = req.user.id;

    const goals = await Goal.find({ createdBy: userId, isDeleted: false });
    const modules = await Module.find({ goalId: { $in: goals.map(g => g._id) }, isDeleted: false });
    const journals = await Journal.find({ userId });
    const resources = await Resource.find({ userId });

    const data = { goals, modules, journals, resources };

    if (req.query.format === "csv") {
      const parser = new Parser();
      const csv = parser.parse(data.goals); // You can allow choosing what to export
      res.header("Content-Type", "text/csv");
      return res.status(200).send(csv);
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
