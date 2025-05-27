const Journal = require("../models/Journal");

exports.addJournal = async (req, res) => {
  try {
    const { date, entry, tags } = req.body;
    const journal = new Journal({
      userId: req.user.id,
      date,
      entry,
      tags,
    });
    await journal.save();
    res.status(201).json(journal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyJournals = async (req, res) => {
  try {
    const journals = await Journal.find({ userId: req.user.id }).sort({ date: -1 });
    res.status(200).json(journals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
