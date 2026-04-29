const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.send("All fields required");

  const hashed = await bcrypt.hash(password, 10);

  await User.create({
    email,
    password: hashed
  });

  res.redirect("/login");
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.send("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send("Wrong password");

  const token = jwt.sign({ id: user._id }, "secretkey");

  res.cookie("token", token);
  res.redirect("/");
};