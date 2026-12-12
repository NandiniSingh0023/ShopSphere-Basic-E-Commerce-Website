# ShopSphere — Semester 3 Project Report

---

## 1. Project Introduction
**ShopSphere** is a basic full-stack e-commerce web application built using the **MERN stack** (MongoDB, Express.js, React.js + Vite, and Node.js).  
The website allows customers to browse products, search by product name, filter by category, view product details, manage a shopping cart, register/log in securely, place demo orders, and check their order history. It also includes a simple Admin Panel where an administrator can log in, add/edit/delete products, and view customer orders.

---

## 2. Problem Statement
Many small campus stores and beginner learners rely on static pages or manual order tracking (such as spreadsheets or messages), making it hard to:
- Display updated product availability and pricing,
- Let users search and filter items quickly,
- Maintain a persistent shopping cart and track order records, and
- Manage inventory from a single simple interface.

ShopSphere solves this by providing a clean, beginner-friendly web storefront backed by a REST API and MongoDB database.

---

## 3. Project Objectives
1. Build an attractive, responsive, and easy-to-use online storefront in React + Vite.
2. Implement search by product name and filtering by category.
3. Provide a persistent shopping cart with add, remove, quantity update, and total calculation.
4. Implement secure user registration and login using `bcryptjs` password hashing and JWT authentication.
5. Allow logged-in users to place demo orders and view their previous order history.
6. Build a simple Admin Panel to manage products (CRUD) and view customer orders.
7. Run the complete application locally (`localhost:5173` and `localhost:5000`) with organized source code and clean documentation.

---

## 4. Software and Hardware Requirements

### Software Requirements
- **Operating System:** Windows 10/11 (or macOS / Linux)
- **Runtime:** Node.js (v18+ — verified on v24.17.0)
- **Package Manager:** npm
- **Database:** MongoDB Community Server (local) or MongoDB Atlas
- **Code Editor:** Visual Studio Code
- **API Testing Tool:** Postman
- **Version Control:** Git & GitHub
- **Web Browser:** Google Chrome / Microsoft Edge

### Hardware Requirements (Minimum)
- **Processor:** Dual-core CPU (Intel Core i3 / AMD Ryzen 3 or equivalent)
- **RAM:** 4 GB minimum (8 GB recommended)
- **Storage:** 500 MB free disk space for project files and dependencies
- **Display:** 1280×720 or higher resolution

---

## 5. Technologies Used
| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | React.js + Vite | Component-based UI and fast local development |
| Routing | React Router DOM | Client-side navigation between pages |
| HTTP Client | Axios | Communicates with Express backend APIs |
| Styling | CSS3 (Flexbox & Grid) | Responsive layouts for desktop and mobile |
| Backend | Node.js + Express.js | REST API server, routing, and middleware |
| Database | MongoDB + Mongoose | Document database and schema modeling |
| Security | `bcryptjs`, `jsonwebtoken` | Password hashing and JWT session tokens |
| Config | `dotenv`, `cors` | Environment variables and cross-origin requests |

---

## 6. System Architecture

ShopSphere follows a clean **3-tier client-server architecture**:

```text
+-----------------------------------+
|   Frontend (React + Vite)         |
|   http://localhost:5173           |
|   - Pages & Reusable Components   |
|   - AuthContext & CartContext     |
|   - Axios (src/services/*)        |
+-----------------+-----------------+
                  |  HTTP / JSON (REST API + JWT Bearer Token)
                  v
+-----------------------------------+
|   Backend (Node.js + Express)     |
|   http://localhost:5000           |
|   - Routes (/api/auth, /admin,    |
|     /products, /orders)           |
|   - Middleware (protect,          |
|     adminProtect, errorHandler)   |
|   - Controllers (business logic)  |
+-----------------+-----------------+
                  |  Mongoose ODM
                  v
+-----------------------------------+
|   Database (MongoDB)              |
|   - users collection              |
|   - products collection           |
|   - orders collection             |
+-----------------------------------+
```

---

## 7. Database Design (MongoDB & Mongoose)

### 1. User Collection (`User.js`)
| Field | Type | Constraints |
|-------|------|-------------|
| `name` | String | Required, trimmed |
| `email` | String | Required, unique, lowercase, trimmed |
| `password` | String | Required, min 6 chars (hashed via `bcryptjs`) |
| `createdAt` / `updatedAt` | Date | Auto-generated timestamps |

### 2. Product Collection (`Product.js`)
| Field | Type | Constraints |
|-------|------|-------------|
| `name` | String | Required, trimmed |
| `description` | String | Required, trimmed |
| `price` | Number | Required, min `0` |
| `image` | String | Required, trimmed |
| `category` | String | Required, trimmed |
| `stock` | Number | Required, min `0`, default `0` |
| `createdAt` / `updatedAt` | Date | Auto-generated timestamps |

### 3. Order Collection (`Order.js`)
| Field | Type | Constraints |
|-------|------|-------------|
| `userId` | ObjectId (`ref: "User"`) | Required |
| `products` | Array of subdocuments | Each has `productId` (`ref: "Product"`), `name`, `price`, `quantity` |
| `totalAmount` | Number | Required, min `0` |
| `orderDate` | Date | Default `Date.now` |
| `status` | String | Enum: `Placed`, `Confirmed`, `Shipped`, `Delivered` (default `Placed`) |

---

## 8. Main Features
1. **Home Page:** ShopSphere logo, responsive navbar, welcome hero section, featured products, and footer.
2. **Product Listing & Details:** Grid of product cards with View Details; single product page with stock count and Add to Cart.
3. **Search & Category Filtering:** Live search by name, category filter buttons, and "No products found" message with Reset Filters.
4. **Shopping Cart:** Add/remove products, increase/decrease quantity (bounded by stock), total calculation, empty-cart message, and `localStorage` persistence.
5. **User Authentication:** Register, login, logout, validation, `bcryptjs` hashing, and JWT authorization.
6. **Order Placement & History:** Place demo orders from Cart (updates stock in MongoDB), show Order Confirmation screen, and list user order history at `/orders`.
7. **Simple Admin Panel (`/admin`):** Admin login, product table, Add/Edit/Delete product forms, and Customer Orders table.

---

## 9. Screenshots Checklist (For Practical File / PPT)
Capture and attach these screenshots from `http://localhost:5173`:
- [ ] **1. Home Page** (Navbar, Welcome banner, Featured Products, Footer)
- [ ] **2. Product Listing Page** (All products + Search & Category filter active)
- [ ] **3. Empty Search Result** ("No products found" + Reset Filters button)
- [ ] **4. Product Details Page** (Image, description, stock status, Add to Cart)
- [ ] **5. Shopping Cart Page** (Cart items, `+`/`-` quantity controls, Order Summary)
- [ ] **6. Register & Login Pages** (Form validation & logged-in Navbar state)
- [ ] **7. Order Confirmation & My Orders Page** (Confirmed order + order history list)
- [ ] **8. Admin Login & Admin Dashboard** (Add/Edit product form, Products table, Customer Orders table)
- [ ] **9. Postman API Test Screenshot** (`GET /api/products` or `POST /api/orders` response)
- [ ] **10. MongoDB Compass / Atlas Collection View** (`products`, `users`, `orders`)

---

## 10. Testing Details
- **Backend Automated Verification (`npm.cmd run test:server`):**
  - Verified Mongoose schema validation for `Product` and `Order` (including rejection of empty orders).
  - Verified `loginAdmin` + `adminProtect` JWT flow.
  - Verified `protect` middleware rejects malformed/missing JWT tokens with `401`.
  - Verified `createProduct` rejects invalid/non-numeric prices with `400`.
  - Verified `placeOrder` rejects empty carts with `400`.
  - Verified `errorHandler` maps Mongoose `CastError` to `400`.
- **Frontend Production Build Verification (`npm.cmd run build:client`):**
  - Verified all React components, routes, contexts, services, and CSS bundles compile cleanly via Vite with zero errors.
- **API Manual Testing (Postman):**
  - Documented full endpoint test cases in [docs/POSTMAN_TESTING.md](POSTMAN_TESTING.md).

---

## 11. Instructions to Run Locally
1. Install backend and frontend dependencies:
   - `npm.cmd --prefix server install`
   - `npm.cmd --prefix client install`
2. Configure `server/.env` from `server/.env.example` with your `MONGO_URI` and `JWT_SECRET`.
3. Seed sample products: `npm.cmd run seed`
4. Start backend (`http://localhost:5000`): `npm.cmd run dev:server`
5. Start frontend (`http://localhost:5173`): `npm.cmd run dev:client`

---

## 12. Conclusion
ShopSphere successfully demonstrates how a complete full-stack e-commerce web application works using MongoDB, Express.js, React.js, and Node.js. The project keeps the architecture clean, modular, and beginner-friendly, making every layer easy to understand, test, and explain during a Semester 3 practical examination.

---

## 13. Future Scope
- Order status updates from the Admin Panel (`Placed` → `Shipped` → `Delivered`)
- Product image upload using cloud storage
- Pagination and sorting (price low-to-high / high-to-low)
- User profile editing and saved shipping addresses
- Test payment gateway integration (e.g., Razorpay/Stripe sandbox) in future semesters
