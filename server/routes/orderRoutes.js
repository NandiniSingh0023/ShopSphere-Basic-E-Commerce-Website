const express = require("express");
const {
  placeOrder,
  getMyOrders,
  getAllOrders,
} = require("../controllers/orderController");
const { protect, adminProtect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, placeOrder);
router.get("/myorders", protect, getMyOrders);
router.get("/", adminProtect, getAllOrders);

module.exports = router;
