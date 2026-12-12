# ShopSphere — Viva Questions and Answers (25 Q&A)

Beginner-friendly questions and answers prepared for your Semester 3 college practical examination and viva.

---

## Section A: React & Frontend

### 1. What is React.js, and why did you use Vite with it?
**Answer:** React.js is a JavaScript library for building user interfaces using reusable components (like `Navbar`, `Footer`, and `ProductCard`). Vite is a modern build tool and local development server that starts very quickly and updates the browser almost instantly when code is edited.

### 2. What is the difference between `props` and `state` in React?
**Answer:** `props` are read-only inputs passed from a parent component to a child component (for example, passing `product` to `<ProductCard product={product} />`). `state` is data managed inside a component (using `useState`) that changes over time, such as `searchQuery` or `cartItems`.

### 3. Why did you use React Router DOM (`BrowserRouter`, `Routes`, `Route`)?
**Answer:** React Router DOM enables client-side navigation between pages (`/`, `/products`, `/products/:id`, `/cart`, `/login`, `/register`, `/orders`, `/admin`) without reloading the entire HTML page from the server.

### 4. What does the `useEffect` hook do in ShopSphere?
**Answer:** `useEffect` runs side effects after a component renders—for example, fetching products from `/api/products` when `HomePage` or `ProductsPage` opens, or saving `cartItems` to `localStorage` whenever the cart changes in `CartContext`.

### 5. Why did you use React Context (`CartContext` and `AuthContext`)?
**Answer:** Multiple unrelated components need access to the same global state. For example, `ProductDetailsPage` adds items to the cart, `Navbar` shows the live cart count badge, and `CartPage` displays and updates cart items. Context shares this state cleanly without passing props down through every level.

---

## Section B: Node.js & Express.js

### 6. What is Node.js?
**Answer:** Node.js is a JavaScript runtime built on Chrome's V8 engine that lets us run JavaScript on the server (outside the browser) to build backend APIs and connect to databases.

### 7. What is Express.js, and why did you use it?
**Answer:** Express.js is a lightweight web framework for Node.js that simplifies creating HTTP endpoints (`GET`, `POST`, `PUT`, `DELETE`), parsing JSON request bodies (`express.json()`), and organizing middleware and routes.

### 8. What is middleware in Express? Give an example from ShopSphere.
**Answer:** Middleware is a function that runs between receiving a request and sending the final response (`(req, res, next)`). In ShopSphere, we use:
- `cors` to allow requests from `http://localhost:5173`,
- `express.json()` to parse JSON bodies,
- `protect` and `adminProtect` in `authMiddleware.js` to verify JWT tokens, and
- `notFound` / `errorHandler` in `errorMiddleware.js` to return clean JSON errors.

### 9. Why is CORS needed in this project?
**Answer:** By default, browsers block a web page on one origin (`http://localhost:5173`) from calling an API on a different port (`http://localhost:5000`). Enabling `cors({ origin: "http://localhost:5173" })` in `server.js` explicitly permits our local React frontend to communicate with our local Express backend.

### 10. Why did you separate `routes/`, `controllers/`, and `models/`?
**Answer:** Separating them keeps the code organized and easy to maintain:
- `models/` defines the MongoDB data structure,
- `routes/` maps URL paths (like `/api/products`) to handler functions, and
- `controllers/` contains the actual logic for processing requests and talking to the database.

---

## Section C: MongoDB & Mongoose

### 11. What is MongoDB, and why is it called a NoSQL database?
**Answer:** MongoDB is a document-oriented NoSQL database that stores data as flexible JSON-like documents (BSON) inside collections rather than rigid SQL tables with rows and columns.

### 12. What is Mongoose, and why use it with MongoDB?
**Answer:** Mongoose is an Object Data Modeling (ODM) library for Node.js and MongoDB. It lets us define structured schemas (`User`, `Product`, `Order`), validate required fields and minimum values (like `price >= 0`), and run clean queries like `Product.find()` or `Order.create()`.

### 13. What Mongoose models are used in ShopSphere?
**Answer:** Three models:
1. `User`: `name`, `email`, `password`
2. `Product`: `name`, `description`, `price`, `image`, `category`, `stock`
3. `Order`: `userId` (reference to `User`), `products` (array referencing `Product`), `totalAmount`, `orderDate`, `status`

### 14. How are collections linked in your `Order` model?
**Answer:** The `Order` model stores `userId` with `type: mongoose.Schema.Types.ObjectId, ref: "User"` and each ordered item stores `productId` with `ref: "Product"`. In `getAllOrders`, calling `.populate("userId", "name email")` automatically fetches the customer's name and email from the `users` collection.

---

## Section D: REST APIs & Postman

### 15. What is a REST API, and which HTTP methods did you use?
**Answer:** A REST API lets the frontend and backend communicate over HTTP using standard URLs and JSON data. ShopSphere uses:
- `GET` to read products and orders,
- `POST` to register, login, add products, and place orders,
- `PUT` to update an existing product, and
- `DELETE` to delete a product.

### 16. What are common HTTP status codes used in ShopSphere?
**Answer:**
- `200 OK`: Successful read, login, or update
- `201 Created`: New user, product, or order created
- `400 Bad Request`: Missing/invalid input or insufficient stock
- `401 Unauthorized`: Missing/invalid JWT token or wrong login password
- `403 Forbidden`: Non-admin user accessing an admin route
- `404 Not Found`: Product or route does not exist

### 17. How did you test your backend APIs before and after connecting the frontend?
**Answer:** Using **Postman** (documented in `docs/POSTMAN_TESTING.md`) to test every endpoint with JSON payloads and `Authorization: Bearer <token>` headers, and using `npm.cmd run test:server` (`server/tests/verifyBackend.js`) to verify validation and middleware rules.

---

## Section E: Authentication & Security

### 18. Why should passwords never be stored in plain text, and how did you hash them?
**Answer:** If a database is ever exposed, plain-text passwords compromise user accounts. In `User.js`, a Mongoose `pre("save")` hook generates a salt (`bcrypt.genSalt(10)`) and hashes the password with `bcryptjs` (`bcrypt.hash`) before saving. During login, `bcrypt.compare` checks the entered password against the stored hash.

### 19. What is JWT (JSON Web Token) and how does login work in ShopSphere?
**Answer:** A JWT is a digitally signed token created by the server using `JWT_SECRET` when a user logs in or registers. The React app stores the token in `localStorage` and sends it in the `Authorization: Bearer <token>` header (via an Axios request interceptor in `api.js`). Protected routes verify the token using `jwt.verify()` before allowing access.

### 20. Why do we use a `.env` file, and why is it listed in `.gitignore`?
**Answer:** `.env` stores environment-specific configuration and secrets like `MONGO_URI`, `JWT_SECRET`, and `ADMIN_PASSWORD`. Keeping `.env` in `.gitignore` prevents private credentials from being pushed to GitHub, while `.env.example` shows teammates/examiners which variables are needed.

---

## Section F: ShopSphere Project Design

### 21. How does product search and category filtering work?
**Answer:** On `ProductsPage.jsx`, `searchQuery` stores the text typed by the user and `selectedCategory` stores the active category pill (`"All"` by default). The product array is filtered using both conditions (`matchesCategory && matchesSearch`), and if zero products match, a `"No products found"` message with a **Reset Filters** button is displayed.

### 22. How does your shopping cart prevent ordering more items than available in stock?
**Answer:** Both `CartContext` (`addToCart` and `updateQuantity`) and `CartPage` check `product.stock` so the user cannot increase quantity past available stock in the UI. Additionally, the backend `placeOrder` controller re-checks `product.stock < qty` in MongoDB before accepting the order.

### 23. Why does the backend recalculate `totalAmount` when placing an order instead of trusting the frontend total?
**Answer:** Frontend values can be modified in browser developer tools. Reading each product's real `price` directly from MongoDB inside `orderController.js` ensures the order total is always accurate and secure.

### 24. How is Admin access handled without a complex role-management system?
**Answer:** Admin credentials (`ADMIN_EMAIL` and `ADMIN_PASSWORD`) are stored in `server/.env`. Logging in at `POST /api/admin/login` issues a JWT containing `{ isAdmin: true }`, and `adminProtect` middleware checks `decoded.isAdmin` before allowing product creation, editing, deletion, or viewing all customer orders.

### 25. Why did you not integrate a real payment gateway or deploy the backend to the cloud?
**Answer:** ShopSphere is designed strictly as a Semester 3 educational college project running locally (`localhost:5173` frontend, `localhost:5000` backend, and local/Atlas MongoDB) to demonstrate full-stack CRUD, authentication, and order workflows clearly without unnecessary production complexity.
