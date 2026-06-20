const express = require("express");

console.log("AUTH ROUTES LOADED");

const router = express.Router();

const {
  register,
  login
} = require("../controllers/authController");

router.post("/register", register);

router.post("/login", login);

router.get("/test", (req, res) => {
  res.send("Login Route Working");
});

module.exports = router;