const errorMiddleware = require("../middleware/errorMiddleware");
const cartDB = require("../models/cartModels");
const statusText = require("../utils/statustext");

//Add Item To Cart
const addItem = errorMiddleware(async (req, res) => {
  const { productId, quantity } = req.body;

  const currentUser = req.user;
  if (!currentUser) {
    return res
      .status(404)
      .json({ status: statusText.FAIL, message: "User Not Found" });
  }

  if (!productId || !quantity) {
    return res
      .status(400)
      .json({ status: statusText.FAIL, message: "Please Enter Provided Data" });
  }
  const newItem = await cartDB.create({
    user: currentUser.id,
    items: [
      {
        products: productId,
        quantity,
      },
    ],
  });

  newItem.save();
  const cart = await cartDB
    .findOne({ user: req.user.id })
    .populate("items.products");
  res.json({ data: { currentUser } });
});

// Get Cart
const getCart = errorMiddleware(async (req, res) => {
  const currentUser = req.user;
  if (!currentUser) {
    return res
      .status(404)
      .json({ status: statusText.FAIL, message: "User Not Found" });
  }

  const cart = await cartDB
    .find({ user: req.user.id })
    .populate("items.products");

  if (!cart) {
    return res.status(404).json({
      status: statusText.FAIL,
      data: { message: "Your Cart is Empty" },
    });
  }

  res.status(200).json({ status: statusText.SUCCESS, data: { cart } });
});

// Update Item   مراجعة الجزء بتاع التحديث
const updateItem = errorMiddleware(async (req, res) => {
  const { productId, quantity } = req.body;
  const currentUser = req.user;

  if (!currentUser) {
    return res.status(404).json({ status: "FAIL", message: "User Not Found" });
  }

  if (!productId || !quantity) {
    return res.status(400).json({
      status: "FAIL",
      message: "Please provide data",
    });
  }

  // جلب سلة المستخدم
  const cart = await cartDB
    .findOne({ user: currentUser.id })
    .populate("items.products");

  if (!cart) {
    return res.status(404).json({ status: "FAIL", message: "Cart not found" });
  }

  // البحث عن العنصر داخل السلة
  const item = cart.items.find((i) => i.products.id.toString() === productId);

  if (!item) {
    return res
      .status(404)
      .json({ status: "FAIL", message: "Item not found in cart" });
  }

  // تحديث الكمية
  item.quantity = quantity;

  await cart.save();

  res.json({ status: "SUCCESS", message: "Cart item updated" });
});

// Remove from Cart:

module.exports = {
  getCart,
  addItem,
  updateItem,
};
