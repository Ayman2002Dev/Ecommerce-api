import express from "express";
import * as cartControllers from "../controller/cartControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get Cart
router.route("/").get(authMiddleware, cartControllers.getCart);

// Add Item To Cart
router.route("/").post(authMiddleware, cartControllers.addItem);

// Update Item In Cart
router.route("/").patch(authMiddleware, cartControllers.updateItem);

export default router;
