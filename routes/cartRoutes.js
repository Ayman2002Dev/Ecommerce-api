const express = require("express");
const cartControllers = require("../controller/cartControllers");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get Cart
router.route("/").get(authMiddleware, cartControllers.getCart);

// Add Item To Cart
router.route("/").post(authMiddleware, cartControllers.addItem);

// Update Item In Cart
router.route("/").patch(authMiddleware, cartControllers.updateItem);

module.exports = router;
