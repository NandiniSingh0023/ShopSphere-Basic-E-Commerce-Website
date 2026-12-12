const path = require("path");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

dotenv.config({ path: path.join(__dirname, ".env") });

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description:
      "Comfortable over-ear wireless headphones with clear sound and 20-hour battery life.",
    price: 1999,
    image: "/images/headphones.svg",
    category: "Electronics",
    stock: 15,
  },
  {
    name: "Fitness Smart Watch",
    description:
      "Track daily steps, heart rate, and notifications with a bright color display.",
    price: 2499,
    image: "/images/smartwatch.svg",
    category: "Electronics",
    stock: 10,
  },
  {
    name: "Everyday Laptop Backpack",
    description:
      "Water-resistant backpack with a padded 15.6-inch laptop compartment and front pocket.",
    price: 1299,
    image: "/images/backpack.svg",
    category: "Accessories",
    stock: 22,
  },
  {
    name: "Compact Mechanical Keyboard",
    description:
      "Tactile mechanical keys in a space-saving layout, great for coding and assignments.",
    price: 2799,
    image: "/images/keyboard.svg",
    category: "Electronics",
    stock: 8,
  },
  {
    name: "Ergonomic Wireless Mouse",
    description:
      "Lightweight wireless mouse with quiet clicks and smooth optical tracking.",
    price: 799,
    image: "/images/mouse.svg",
    category: "Electronics",
    stock: 25,
  },
  {
    name: "Cotton Campus Hoodie",
    description:
      "Soft fleece-lined pullover hoodie with a front kangaroo pocket for everyday comfort.",
    price: 1199,
    image: "/images/hoodie.svg",
    category: "Fashion",
    stock: 18,
  },
  {
    name: "LED Study Desk Lamp",
    description:
      "Adjustable eye-care study lamp with three brightness levels and USB power.",
    price: 899,
    image: "/images/desklamp.svg",
    category: "Home",
    stock: 14,
  },
  {
    name: "Insulated Steel Water Bottle",
    description:
      "750ml double-wall stainless steel bottle that keeps drinks cold or hot for hours.",
    price: 599,
    image: "/images/bottle.svg",
    category: "Accessories",
    stock: 30,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${inserted.length} products into MongoDB.`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed products:", error.message);
    process.exit(1);
  }
};

seedProducts();
