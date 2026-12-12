const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");
const { protect, adminProtect } = require("../middleware/authMiddleware");
const { loginAdmin } = require("../controllers/adminController");
const { createProduct } = require("../controllers/productController");
const { placeOrder } = require("../controllers/orderController");
const { errorHandler } = require("../middleware/errorMiddleware");

async function runTests() {
  process.env.JWT_SECRET = "verify_test_secret";
  process.env.ADMIN_EMAIL = "admin@shopsphere.com";
  process.env.ADMIN_PASSWORD = "admin123";

  // 1. Validate Product schema
  const validProduct = new Product({
    name: "Test Keyboard",
    description: "Compact mechanical keyboard",
    price: 2799,
    image: "/images/keyboard.svg",
    category: "Electronics",
    stock: 8,
  });
  await validProduct.validate();

  // 2. Validate Order schema rejects empty product lists
  const invalidOrder = new Order({
    userId: new mongoose.Types.ObjectId(),
    products: [],
    totalAmount: 0,
  });
  await assert.rejects(() => invalidOrder.validate(), /at least one product/i);

  // 3. Verify Admin login + adminProtect flow
  let adminToken = "";
  loginAdmin(
    { body: { email: "admin@shopsphere.com", password: "admin123" } },
    {
      json(payload) {
        adminToken = payload.token;
        assert.equal(payload.isAdmin, true);
      },
    },
    (err) => {
      throw err;
    }
  );
  assert.ok(adminToken);

  let adminPassed = false;
  adminProtect(
    { headers: { authorization: `Bearer ${adminToken}` } },
    { status() {} },
    (err) => {
      assert.equal(err, undefined);
      adminPassed = true;
    }
  );
  assert.equal(adminPassed, true);

  // 4. Verify protect rejects malformed JWT cleanly
  await new Promise((resolve) => {
    const res = { statusCode: 200, status(c) { this.statusCode = c; } };
    protect(
      { headers: { authorization: "Bearer invalid.jwt.token" } },
      res,
      (err) => {
        assert.equal(res.statusCode, 401);
        assert.match(err.message, /invalid token/i);
        resolve();
      }
    );
  });

  // 5. Verify createProduct rejects non-numeric price cleanly
  await new Promise((resolve) => {
    const res = { statusCode: 200, status(c) { this.statusCode = c; } };
    createProduct(
      {
        body: {
          name: "Bad Price Item",
          description: "Test",
          price: "not-a-number",
          image: "/images/mouse.svg",
          category: "Electronics",
          stock: 5,
        },
      },
      res,
      (err) => {
        assert.equal(res.statusCode, 400);
        assert.match(err.message, /non-negative number/i);
        resolve();
      }
    );
  });

  // 6. Verify placeOrder rejects empty orders
  await new Promise((resolve) => {
    const res = { statusCode: 200, status(c) { this.statusCode = c; } };
    placeOrder({ body: { products: [] }, user: { _id: "1" } }, res, (err) => {
      assert.equal(res.statusCode, 400);
      assert.match(err.message, /empty order/i);
      resolve();
    });
  });

  // 7. Verify errorHandler sets 400 for Mongoose CastError
  let handledStatus = 0;
  errorHandler(
    { name: "CastError", message: "Cast failed" },
    {},
    {
      statusCode: 200,
      status(c) {
        handledStatus = c;
        return this;
      },
      json() {},
    }
  );
  assert.equal(handledStatus, 400);

  // Ensure User model loads cleanly
  assert.equal(User.modelName, "User");

  console.log("All 7 backend verification checks passed!");
}

runTests().catch((error) => {
  console.error("Backend verification failed:", error);
  process.exit(1);
});
