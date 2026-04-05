const express = require("express");
const router = express.Router();

const User = require("../models/user");

// 👇 TEST ROUTE
router.get("/test", (req, res) => {
  res.send("User route working ✅");
});


router.get("/add/:name/:age/:role/:currentUserRole", async (req, res) => {
  const { name, age, role, currentUserRole } = req.params;

  if (currentUserRole !== "admin") {
    return res.status(403).json({
      message: "Access denied ❌ Only admin can add users"
    });
  }

  const newUser = new User({
    name,
    age,
    role
  });

  await newUser.save();

  const allUsers = await User.find();

  res.json({
    message: "User added to DB ✅",
    allUsers
  });
});

router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});
// 👇 REGISTER ROUTE
router.post("/register", (req, res) => {
  const { name, age } = req.body;

  const newUser = { name, age };
  users.push(newUser);

  res.json({
    message: "User added successfully ✅",
    data: newUser
  });
});

module.exports = router;