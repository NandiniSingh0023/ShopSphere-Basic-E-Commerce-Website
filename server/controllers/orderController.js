const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc    Place a new order (logged-in user)
// @route   POST /api/orders
const placeOrder = async (req, res, next) => {
  try {
    const { products } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      res.status(400);
      throw new Error("Cannot place an empty order");
    }

    const orderItems = [];
    const stockUpdates = [];
    let totalAmount = 0;

    // Verify all products and stock before saving the order
    for (const item of products) {
      const { productId, quantity } = item;

      if (!mongoose.Types.ObjectId.isValid(productId)) {
        res.status(400);
        throw new Error("Invalid product ID in order");
      }

      const qty = Number(quantity);
      if (!Number.isInteger(qty) || qty < 1) {
        res.status(400);
        throw new Error("Quantity must be at least 1");
      }

      const product = await Product.findById(productId);
      if (!product) {
        res.status(404);
        throw new Error("One of the products in your cart no longer exists");
      }

      if (product.stock < qty) {
        res.status(400);
        throw new Error(
          `Not enough stock for "${product.name}" (${product.stock} available)`
        );
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: qty,
      });

      totalAmount += product.price * qty;
      stockUpdates.push({ product, qty });
    }

    // Reduce available stock for ordered products
    for (const { product, qty } of stockUpdates) {
      product.stock -= qty;
      await product.save();
    }

    const order = await Order.create({
      userId: req.user._id,
      products: orderItems,
      totalAmount,
      status: "Placed",
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders belonging to the logged-in user
// @route   GET /api/orders/myorders
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({
      orderDate: -1,
    });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all customer orders (Admin)
// @route   GET /api/orders
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
};
