import errorMiddleware from "../middleware/errorMiddleware.js";
import cartDB from "../models/cartModels.js";
import statusText from "../utils/statustext.js";

//Add Item To Cart
export const addItem = errorMiddleware(async (req, res) => {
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
  res.status(201).json({ status: statusText.SUCCESS, data: { cart } });
});

// Get Cart
export const getCart = errorMiddleware(async (req, res) => {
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
export const updateItem = errorMiddleware(async (req, res) => {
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
