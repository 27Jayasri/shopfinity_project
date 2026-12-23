const express = require("express");
const router = express.Router();
const User = require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

// LOGIN
router.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);

  if (user) res.send(user);
  else res.status(400).send("Invalid login");
});

module.exports = router;