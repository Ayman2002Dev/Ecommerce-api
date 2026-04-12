import express from "express";
import multer from "multer";
import * as userControllers from "../controller/userControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";
import allowedTo from "../middleware/allowedTo.js";

const router = express.Router();

const storage = multer.memoryStorage();
export const upload = multer({ storage });

// Get all Users
router
  .route("/")
  .get(authMiddleware, allowedTo("ADMIN"), userControllers.getAllUsers);

// Profile
router.route("/profile").get(authMiddleware, userControllers.profile);
router
  .route("/profile")
  .patch(authMiddleware, upload.single("image"), userControllers.updateProfile);

// Delete User by ID

export default router;
