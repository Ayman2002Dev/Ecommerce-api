const express = require("express");
const authControllers = require("../controller/authControllers");
const passport = require("passport");
const router = express.Router();

// Register
router.route("/register").post(authControllers.register);

// Login
router.route("/login").post(authControllers.login);

// Google Login
router
  .route("/google")
  .get(passport.authenticate("google", { scope: ["profile", "email"] }));

// Google CallBack
router
  .route("/google/callback")
  .get(
    passport.authenticate("google", { failureRedirect: "/" }),
    (req, res) => {
      // لو نجح يرجع للـ frontend
      res.redirect("http://localhost:5173/profile");
    }
  );

module.exports = router;
