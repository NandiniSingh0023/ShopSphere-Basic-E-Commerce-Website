const mongoose = require("mongoose");
const Product = require("../models/Product");

const parseNonNegativeNumber = (value, fieldName) => {
  const num = Number(value);
  if (Number.isNaN(num) || num < 0) {
    const err = new Error(`${fieldName} must be a valid non-negative number`);
    err.statusCode = 400;
    throw err;
  }
  return num;
};

// @desc    Get all products (with optional search and category filter)
// @route   GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search && search.trim()) {
      filter.name = { $regex: search.trim(), $options: "i" };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single product by ID
// @route   GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid product ID");
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new product
// @route   POST /api/products
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, image, category, stock } = req.body;

    if (!name || !description || price === undefined || !image || !category) {
      res.status(400);
      throw new Error("Please fill in all required product fields");
    }

    const parsedPrice = parseNonNegativeNumber(price, "Price");
    const parsedStock =
      stock !== undefined ? parseNonNegativeNumber(stock, "Stock") : 0;

    const product = await Product.create({
      name,
      description,
      price: parsedPrice,
      image,
      category,
      stock: parsedStock,
    });

    res.status(201).json(product);
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    } else if (error.name === "ValidationError") {
      res.status(400);
    }
    next(error);
  }
};

// @desc    Update an existing product
// @route   PUT /api/products/:id
const updateProduct = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid product ID");
    }

    const { name, description, price, image, category, stock } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (price !== undefined) {
      updates.price = parseNonNegativeNumber(price, "Price");
    }
    if (image !== undefined) updates.image = image;
    if (category !== undefined) updates.category = category;
    if (stock !== undefined) {
      updates.stock = parseNonNegativeNumber(stock, "Stock");
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json(updatedProduct);
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    } else if (error.name === "ValidationError") {
      res.status(400);
    }
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid product ID");
    }

    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
