# ShopSphere — Postman API Testing Guide

Base URL (local backend): `http://localhost:5000`

Before testing, make sure:
1. MongoDB is running (or your Atlas URI is set in `server/.env`).
2. You seeded sample products (`npm run seed`).
3. The backend server is running (`npm run dev:server`).

---

## 1. Health Check
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/health`
- **Expected:** `200 OK` with `{ "status": "ok", "message": "ShopSphere backend server is running" }`

## 2. Register a Customer
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/register`
- **Body (JSON):**
  ```json
  {
    "name": "Nandini",
    "email": "nandini@example.com",
    "password": "password123"
  }
  ```
- **Expected:** `201 Created` returning `_id`, `name`, `email`, and `token`.

## 3. Login Customer
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/login`
- **Body (JSON):**
  ```json
  {
    "email": "nandini@example.com",
    "password": "password123"
  }
  ```
- **Expected:** `200 OK` returning user info and JWT `token` (copy this for placing orders).

## 4. Get All Products
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/products`
- **Optional query params:** `?category=Electronics` or `?search=watch`
- **Expected:** `200 OK` with an array of products.

## 5. Get Single Product
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/products/<PRODUCT_ID>`
- **Expected:** `200 OK` with the product object (or `404` if not found).

## 6. Admin Login
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/admin/login`
- **Body (JSON):**
  ```json
  {
    "email": "admin@shopsphere.com",
    "password": "admin123"
  }
  ```
- **Expected:** `200 OK` returning `{ "email": "...", "isAdmin": true, "token": "..." }`.

## 7. Add / Update / Delete Product (Admin)
Set header `Authorization: Bearer <ADMIN_TOKEN>` for all three:
- **Add:** `POST http://localhost:5000/api/products`
  ```json
  {
    "name": "USB-C Hub",
    "description": "4-port compact USB-C adapter for laptops.",
    "price": 699,
    "image": "/images/keyboard.svg",
    "category": "Electronics",
    "stock": 12
  }
  ```
- **Update:** `PUT http://localhost:5000/api/products/<PRODUCT_ID>` with updated fields in JSON.
- **Delete:** `DELETE http://localhost:5000/api/products/<PRODUCT_ID>`.

## 8. Place Order & View Orders
Set header `Authorization: Bearer <USER_TOKEN>`:
- **Place Order:** `POST http://localhost:5000/api/orders`
  ```json
  {
    "products": [
      {
        "productId": "<PRODUCT_ID>",
        "quantity": 1
      }
    ]
  }
  ```
- **My Orders:** `GET http://localhost:5000/api/orders/myorders`
- **Admin All Orders (use `<ADMIN_TOKEN>`):** `GET http://localhost:5000/api/orders`
