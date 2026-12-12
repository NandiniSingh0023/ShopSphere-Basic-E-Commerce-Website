const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify JWT token from Authorization: Bearer <token> header
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401);
      throw new Error("Not authorized, please login first");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      res.status(401);
      throw new Error("User account no longer exists");
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    next(new Error(error.message || "Not authorized, invalid token"));
  }
};

// Verify JWT token belongs to the admin session
const adminProtect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401);
      throw new Error("Admin login required");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.isAdmin) {
      res.status(403);
      throw new Error("Admin access required");
    }

    req.admin = decoded;
    next();
  } catch (error) {
    if (!res.statusCode || res.statusCode === 200) {
      res.status(401);
    }
    next(new Error(error.message || "Not authorized as admin"));
  }
};

module.exports = { protect, adminProtect };
