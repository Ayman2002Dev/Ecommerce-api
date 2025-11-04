const express = require("express");
const userControllers = require("../controller/userControllers");
const authMiddleware = require("../middleware/authMiddleware");
const allowedTo = require("../middleware/allowedTo");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const router = express.Router();

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "users",
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

const upload = multer({ storage });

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

module.exports = router;
