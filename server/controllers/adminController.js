const jwt = require("jsonwebtoken");

// @desc    Simple admin login using .env admin credentials
// @route   POST /api/admin/login
const loginAdmin = (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error("Please enter admin email and password");
    }

    const adminEmail = process.env.ADMIN_EMAIL || "admin@shopsphere.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

    if (
      email.trim().toLowerCase() !== adminEmail.toLowerCase() ||
      password !== adminPassword
    ) {
      res.status(401);
      throw new Error("Invalid admin email or password");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in server/.env");
    }

    const token = jwt.sign(
      { isAdmin: true, email: adminEmail },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      email: adminEmail,
      isAdmin: true,
      token,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { loginAdmin };
