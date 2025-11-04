const errorMiddleware = require("../middleware/errorMiddleware");
const productsDB = require("../models/productModels");
const statusText = require("../utils/statustext");
const cloundinary = require("../config/cloudinary");
// Get All Products
const getAllProducts = errorMiddleware(async (req, res) => {
  const products = await productsDB.find();

  if (products.length === 0) {
    return res.status(404).json({
      status: statusText.FAIL,
      data: { message: "No Products Found" },
    });
  }
  res.status(200).json({ status: statusText.SUCCESS, data: { products } });
});

// Get a single product by ID
const getProductById = errorMiddleware(async (req, res, next) => {
  const product = await productsDB.findById(req.params.productId);
  if (!product) {
    return res
      .status(404)
      .json({ status: statusText.FAIL, message: "Product Not Found" });
  }

  res.status(200).json({ status: statusText.SUCCESS, data: { product } });
});

// Create a new product
const createProuct = errorMiddleware(async (req, res) => {
  const { title, price, description, category, stock } = req.body;

  if (!title || !price || !description || !category || !stock) {
    return res.status(401).json({
      status: statusText.FAIL,
      message: "Please enter all the fields",
    });
  }
  console.log(req.user);

  const newProduct = await productsDB.create({
    title,
    price,
    description,
    category,
    stock,
    user: req.user.id,
    image: { url: req.file.path, public_id: req.file.filename },
  });

  newProduct.save();
  res.status(201).json({
    status: statusText.SUCCESS,
    data: { product: newProduct },
  });
});

// Update a product by ID
const UpdateProductById = errorMiddleware(async (req, res) => {
  const product = await productsDB.findByIdAndUpdate(
    req.params.productId,
    { $set: req.body },
    { new: true }
  );
  if (!product) {
    res
      .status(404)
      .json({ status: statusText.FAIL, message: "Product Not Found" });
  }
  res.status(200).json({ status: statusText.SUCCESS, data: { product } });
});

// Delete a product by ID
const deleteProductById = errorMiddleware(async (req, res) => {
  const product = await productsDB.findByIdAndDelete(req.params.productId);

  if (!product) {
    return res
      .status(404)
      .json({ status: statusText.FAIL, message: "Product Not Found" });
  }

  await cloundinary.uploader.destroy(product.image.public_id);
  res.status(200).json({
    status: statusText.SUCCESS,
    message: "Product Deleted Successfully",
  });
});

// Delete all products
const deleteAllProducts = errorMiddleware(async (req, res) => {
  const count = await productsDB.countDocuments();
  if (count === 0) {
    return res.status(404).json({
      status: statusText.FAIL,
      message: "No Products Found",
    });
  }
  const result = await productsDB.deleteMany({});
  res.status(200).json({
    status: statusText.SUCCESS,
    message: `All ${result.deletedCount} Products Deleted Successfully`,
  });
});

// Search Products by title
const searchProducts = errorMiddleware(async (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res
      .status(statusText.FAIL)
      .json({ message: "Please provide a title to search" });
  }

  const products = await productsDB.find({
    title: { $regex: title, $options: "i" },
  });

  if (products.length === 0) {
    return res.status(401).json({
      status: statusText.FAIL,
      message: "No Products Found",
    });
  }
  res.status(200).json({ status: statusText.SUCCESS, data: { products } });
});

module.exports = {
  getAllProducts,
  createProuct,
  getProductById,
  UpdateProductById,
  deleteProductById,
  deleteAllProducts,
  searchProducts,
};
