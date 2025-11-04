const express = require("express");
const productControllers = require("../controller/productControllers");
const authMiddleware = require("../middleware/authMiddleware");
const allowedTo = require("../middleware/allowedTo");
const multer = require("multer");
require("dotenv").config();
const CloudinaryStorage =
  require("multer-storage-cloudinary").CloudinaryStorage;
const cloudinary = require("../config/cloudinary");

const router = express.Router();

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "products",
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

const upload = multer({ storage });

// Search products
router.route("/search").get(authMiddleware, productControllers.searchProducts);

// Get all products
router.route("/").get(authMiddleware, productControllers.getAllProducts);

// Create a new product
router
  .route("/")
  .post(
    authMiddleware,
    allowedTo("ADMIN"),
    upload.single("image"),
    productControllers.createProuct
  );

// Delete all products
router.delete(
  "/all",
  authMiddleware,
  allowedTo("ADMIN"),
  productControllers.deleteAllProducts
);

// Get a single product by ID
router
  .route("/:productId")
  .get(authMiddleware, allowedTo("ADMIN"), productControllers.getProductById);

// Update a product by ID
router
  .route("/:productId")
  .patch(
    authMiddleware,
    allowedTo("ADMIN"),
    productControllers.UpdateProductById
  );

// Delete a product by ID
router
  .route("/:productId")
  .delete(
    authMiddleware,
    allowedTo("ADMIN"),
    productControllers.deleteProductById
  );

module.exports = router;
