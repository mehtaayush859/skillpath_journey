const Friend = require("../models/Friends");

exports.sendRequest = async (req, res) => {
  try {
    const { recipientId } = req.body;

    if (recipientId === req.user.id) {
      return res.status(400).json({ error: "Cannot friend yourself" });
    }

    const request = new Friend({
      requester: req.user.id,
      recipient: recipientId
    });

    await request.save();
    res.status(201).json({ message: "Friend request sent" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.respondRequest = async (req, res) => {
  try {
    const { requestId, status } = req.body;

    const request = await Friend.findById(requestId);
    if (!request || request.recipient.toString() !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized or request not found" });
    }

    if (!["accepted", "declined"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    request.status = status;
    await request.save();
    res.status(200).json({ message: `Friend request ${status}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyFriends = async (req, res) => {
  try {
    const accepted = await Friend.find({
      $or: [
        { requester: req.user.id, status: "accepted" },
        { recipient: req.user.id, status: "accepted" }
      ]
    }).populate("requester recipient", "name username");

    const friends = accepted.map((rel) => {
      const friendUser = rel.requester._id.toString() === req.user.id
        ? rel.recipient
        : rel.requester;
      return {
        id: friendUser._id,
        name: friendUser.name,
        username: friendUser.username
      };
    });

    res.status(200).json(friends);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
