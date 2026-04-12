import express from "express";
import multer from "multer";
import * as productControllers from "../controller/productControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";
import allowedTo from "../middleware/allowedTo.js";

const router = express.Router();

const storage = multer.memoryStorage();
export const upload = multer({ storage });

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
    productControllers.createProuct,
  );

// Delete all products
router.delete(
  "/all",
  authMiddleware,
  allowedTo("ADMIN"),
  productControllers.deleteAllProducts,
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
    productControllers.UpdateProductById,
  );

// Delete a product by ID
router
  .route("/:productId")
  .delete(
    authMiddleware,
    allowedTo("ADMIN"),
    productControllers.deleteProductById,
  );

export default router;
