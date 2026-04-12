import express from "express";
import passport from "passport";
import * as authControllers from "../controller/authControllers.js";

const router = express.Router();

router.route("/register").post(authControllers.register);
router.route("/login").post(authControllers.login);

router
  .route("/google")
  .get(passport.authenticate("google", { scope: ["profile", "email"] }));

router
  .route("/google/callback")
  .get(
    passport.authenticate("google", { failureRedirect: "/" }),
    (req, res) => {
      res.redirect("http://localhost:5173/profile");
    },
  );

export default router;
