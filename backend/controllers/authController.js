const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const slugify = require("slugify");
const logActivity = require("../utils/logActivity");


exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    const baseUsername = slugify(name, { lower: true, strict: true });
    let username = baseUsername;
    let counter = 1;

    while (await User.findOne({ username })) {
      username = `${baseUsername}-${counter++}`;
    }

    const user = new User({ name, email, password: hashed, username });
    await user.save();
    // await logActivity({
    //   userId: req.user.id,
    //   action: "register",
    //   targetType: "User",
    //   targetId: user._id,
    //   description: `User Registered: + ${user.name}`
    // })

    res.status(201).json({ message: "User registered successfully", username });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    // await logActivity({
    //   userId: req.user.id,
    //   action: "login",
    //   targetType: "User",
    //   targetId: user._id,
    //   description: `User logged in`
    // })
    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};