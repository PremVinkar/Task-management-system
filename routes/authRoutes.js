const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");

// Show pages
router.get("/login", (req, res) => res.render("login"));
router.get("/register", (req, res) => res.render("register"));

// Handle form submit
router.post("/register", controller.register);
router.post("/login", controller.login);

module.exports = router;
router.get("/logout", (req, res) => {
  res.clearCookie("token");  // remove JWT
  res.redirect("/login");    // go to login page
});