# ShopSphere — Basic E-Commerce Website

ShopSphere is a beginner-friendly Semester 3 college e-commerce web application built with the **MERN stack** (MongoDB, Express.js, React.js + Vite, and Node.js).  
It runs **100% locally** (`http://localhost:5173` for the frontend and `http://localhost:5000` for the backend) and is designed to be clean, functional, and easy to explain during a practical exam and viva.

---

## Main Features
- **Home Page:** ShopSphere logo, responsive navigation bar, welcome banner, featured products, and footer.
- **Product Catalog:** Browse all products in responsive cards with image, name, price, category, and **View Details**.
- **Product Details:** Shows product image, description, price, stock availability, and **Add to Cart**.
- **Search & Category Filter:** Search products by name, filter by category, and show a friendly message + reset option when no products match.
- **Shopping Cart:** Add/remove items, increase/decrease quantity (within stock limits), calculate total amount, and persist cart in `localStorage`.
- **User Authentication:** Register, login, logout, basic validation, `bcryptjs` password hashing, and JWT authentication.
- **Orders:** Logged-in users can place demo orders (no real payment gateway), see order confirmation, and view their order history.
- **Simple Admin Panel (`/admin`):** Admin login to add, edit, delete products, and view customer orders.

---

## Technology Stack
- **Frontend:** React.js, Vite, JavaScript, CSS, React Router DOM, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Security:** `bcryptjs`, `jsonwebtoken` (JWT), `dotenv`, `cors`
- **Tools:** Git & GitHub, Postman, VS Code

---

## Folder Structure

```text
ShopSphere/
├── client/                 # React + Vite frontend (http://localhost:5173)
│   ├── public/images/      # Local SVG product & fallback images
│   └── src/
│       ├── assets/         # ShopSphere logo
│       ├── components/     # Navbar, Footer, ProductCard
│       ├── context/        # AuthContext, CartContext
│       ├── pages/          # Home, Products, ProductDetails, Cart, Login, Register, Orders, Admin
│       ├── services/       # Axios API helpers
│       └── utils/          # Broken-image fallback helper
├── server/                 # Node + Express backend (http://localhost:5000)
│   ├── config/             # MongoDB connection (db.js)
│   ├── controllers/        # Auth, Admin, Product, Order controllers
│   ├── middleware/         # JWT auth & error middleware
│   ├── models/             # Mongoose schemas (User, Product, Order)
│   ├── routes/             # API routes
│   ├── tests/              # Backend validation checks
│   ├── seed.js             # Sample products seed script
│   └── server.js           # Express app entry point
├── docs/                   # Postman guide, Project Report, Viva Q&A
├── COMMIT_TRACKER.md       # Progress tracker across phases
└── package.json            # Root convenience scripts
```

---

## How to Run Locally

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** installed locally (`mongodb://127.0.0.1:27017/shopsphere`) **or** a free **MongoDB Atlas** connection string

> **Windows PowerShell tip:** If `npm` gives a script-execution policy error (`npm.ps1 cannot be loaded`), either use `npm.cmd` instead of `npm`, or switch your VS Code terminal to **Command Prompt**.

### 2. Install Dependencies
```powershell
npm.cmd --prefix server install
npm.cmd --prefix client install
```

### 3. Configure Environment Variables
Create `server/.env` (copy from `server/.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopsphere
JWT_SECRET=replace_with_a_simple_local_secret_key
ADMIN_EMAIL=admin@shopsphere.com
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:5173
```

### 4. Seed Sample Products
Make sure MongoDB is running, then run:
```powershell
npm.cmd run seed
```

### 5. Start Backend and Frontend (Separate Terminals)
**Terminal 1 — Backend (`http://localhost:5000`):**
```powershell
npm.cmd run dev:server
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```powershell
npm.cmd run dev:client
```

Open **`http://localhost:5173`** in your browser!

### 6. Demo Admin Login
Go to `http://localhost:5173/admin` and sign in with the credentials from `server/.env`:
- **Email:** `admin@shopsphere.com`
- **Password:** `admin123`

---

## Backend API Summary
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/auth/register` | Public | Register customer |
| `POST` | `/api/auth/login` | Public | Login customer |
| `GET` | `/api/auth/me` | User JWT | Get logged-in user profile |
| `POST` | `/api/admin/login` | Public | Admin login |
| `GET` | `/api/products` | Public | List all products |
| `GET` | `/api/products/:id` | Public | Get single product |
| `POST` | `/api/products` | Admin JWT | Create product |
| `PUT` | `/api/products/:id` | Admin JWT | Update product |
| `DELETE` | `/api/products/:id` | Admin JWT | Delete product |
| `POST` | `/api/orders` | User JWT | Place order |
| `GET` | `/api/orders/myorders` | User JWT | Get logged-in user's orders |
| `GET` | `/api/orders` | Admin JWT | Get all customer orders |

See [docs/POSTMAN_TESTING.md](docs/POSTMAN_TESTING.md) for sample Postman requests.

---

## Testing Commands
```powershell
npm.cmd run test:server
npm.cmd run build:client
```
