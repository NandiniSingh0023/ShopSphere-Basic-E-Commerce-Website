import { useEffect, useState } from "react";
import api from "../services/api";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
} from "../services/productService";
import { fetchAllOrders } from "../services/orderService";
import { handleImageError } from "../utils/imageFallback";
import "./AuthPages.css";
import "./AdminPage.css";

const ADMIN_STORAGE_KEY = "shopsphere_admin";

const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  image: "/images/headphones.svg",
  category: "Electronics",
  stock: "",
};

function getInitialAdmin() {
  try {
    const saved = localStorage.getItem(ADMIN_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function AdminPage() {
  const [admin, setAdmin] = useState(getInitialAdmin);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState("");

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  const loadProducts = async () => {
    try {
      setProductsLoading(true);
      setProductsError("");
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setProductsError(
        err.response?.data?.message ||
          "Could not load products. Make sure the backend server is running."
      );
    } finally {
      setProductsLoading(false);
    }
  };

  const loadOrders = async (token) => {
    try {
      setOrdersLoading(true);
      setOrdersError("");
      const data = await fetchAllOrders(token);
      setOrders(data);
    } catch (err) {
      setOrdersError(
        err.response?.data?.message ||
          "Could not load customer orders. Make sure the backend server is running."
      );
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (admin?.token) {
      loadProducts();
      loadOrders(admin.token);
    }
  }, [admin]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    if (!email.trim() || !password) {
      setLoginError("Please enter admin email and password.");
      return;
    }

    try {
      setLoginLoading(true);
      const response = await api.post("/admin/login", {
        email: email.trim(),
        password,
      });
      setAdmin(response.data);
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(response.data));
      setEmail("");
      setPassword("");
    } catch (err) {
      setLoginError(
        err.response?.data?.message ||
          "Admin login failed. Check your credentials and backend server."
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleAdminLogout = () => {
    setAdmin(null);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStartEdit = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name,
      description: product.description,
      price: String(product.price),
      image: product.image,
      category: product.category,
      stock: String(product.stock),
    });
    setFormError("");
    setFormMessage("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError("");
  };

  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${product.name}"?`);
    if (!confirmed) return;

    setFormError("");
    setFormMessage("");

    try {
      await deleteProduct(product._id, admin.token);
      if (editingId === product._id) {
        setEditingId(null);
        setFormData(EMPTY_FORM);
      }
      setFormMessage(`Deleted "${product.name}" successfully.`);
      await loadProducts();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to delete product. Please try again."
      );
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormMessage("");

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.image.trim() ||
      !formData.category.trim() ||
      formData.price === "" ||
      formData.stock === ""
    ) {
      setFormError("Please fill in all product fields.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      image: formData.image.trim(),
      category: formData.category.trim(),
      stock: Number(formData.stock),
    };

    if (payload.price < 0 || payload.stock < 0) {
      setFormError("Price and stock cannot be negative.");
      return;
    }

    try {
      setFormLoading(true);
      if (editingId) {
        await updateProduct(editingId, payload, admin.token);
        setFormMessage("Product updated successfully!");
      } else {
        await createProduct(payload, admin.token);
        setFormMessage("New product added successfully!");
      }
      setEditingId(null);
      setFormData(EMPTY_FORM);
      await loadProducts();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Failed to save product. Please try again."
      );
    } finally {
      setFormLoading(false);
    }
  };

  if (!admin?.token) {
    return (
      <section className="container auth-page">
        <div className="auth-card">
          <h1>Admin Login</h1>
          <p className="auth-subtitle">
            Sign in to manage ShopSphere products and view orders.
          </p>

          {loginError && (
            <p className="auth-error" role="alert">
              {loginError}
            </p>
          )}

          <form onSubmit={handleAdminLogin} className="auth-form" noValidate>
            <div className="form-group">
              <label htmlFor="admin-email">Admin Email</label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@shopsphere.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="admin-password">Admin Password</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit-btn"
              disabled={loginLoading}
            >
              {loginLoading ? "Signing in..." : "Login as Admin"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="container admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Panel</h1>
          <p className="admin-subtitle">Signed in as {admin.email}</p>
        </div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={handleAdminLogout}
        >
          Admin Logout
        </button>
      </div>

      {/* Add / Edit Product Form */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleCancelEdit}
            >
              Cancel Edit
            </button>
          )}
        </div>

        {formError && (
          <p className="auth-error" role="alert">
            {formError}
          </p>
        )}

        {formMessage && (
          <p className="admin-success" role="status">
            {formMessage}
          </p>
        )}

        <form onSubmit={handleProductSubmit} className="admin-form" noValidate>
          <div className="admin-form-grid">
            <div className="form-group">
              <label htmlFor="prod-name">Product Name</label>
              <input
                id="prod-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleFieldChange}
                placeholder="e.g. Wireless Mouse"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-category">Category</label>
              <input
                id="prod-category"
                name="category"
                type="text"
                value={formData.category}
                onChange={handleFieldChange}
                placeholder="e.g. Electronics"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-price">Price (&#8377;)</label>
              <input
                id="prod-price"
                name="price"
                type="number"
                min="0"
                value={formData.price}
                onChange={handleFieldChange}
                placeholder="999"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-stock">Stock</label>
              <input
                id="prod-stock"
                name="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={handleFieldChange}
                placeholder="10"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="prod-image">Image URL or Path</label>
            <input
              id="prod-image"
              name="image"
              type="text"
              value={formData.image}
              onChange={handleFieldChange}
              placeholder="/images/headphones.svg"
            />
          </div>

          <div className="form-group">
            <label htmlFor="prod-description">Description</label>
            <textarea
              id="prod-description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleFieldChange}
              placeholder="Write a short product description..."
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary admin-submit-btn"
            disabled={formLoading}
          >
            {formLoading
              ? "Saving..."
              : editingId
              ? "Update Product"
              : "Add Product"}
          </button>
        </form>
      </div>

      {/* Products Table */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>Products ({products.length})</h2>
          <button
            type="button"
            className="btn btn-outline"
            onClick={loadProducts}
          >
            Refresh
          </button>
        </div>

        {productsLoading && <div className="status-box">Loading products...</div>}

        {!productsLoading && productsError && (
          <div className="error-box" role="alert">
            {productsError}
          </div>
        )}

        {!productsLoading && !productsError && products.length === 0 && (
          <div className="status-box">No products found in the database.</div>
        )}

        {!productsLoading && !productsError && products.length > 0 && (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <img
                        src={product.image}
                        alt={product.name}
                        onError={handleImageError}
                        className="admin-thumb"
                      />
                    </td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>&#8377;{product.price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <div className="admin-actions">
                        <button
                          type="button"
                          className="btn btn-outline admin-action-btn"
                          onClick={() => handleStartEdit(product)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn admin-delete-btn admin-action-btn"
                          onClick={() => handleDeleteProduct(product)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Orders Table */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>Customer Orders ({orders.length})</h2>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => loadOrders(admin.token)}
          >
            Refresh
          </button>
        </div>

        {ordersLoading && <div className="status-box">Loading orders...</div>}

        {!ordersLoading && ordersError && (
          <div className="error-box" role="alert">
            {ordersError}
          </div>
        )}

        {!ordersLoading && !ordersError && orders.length === 0 && (
          <div className="status-box">No customer orders placed yet.</div>
        )}

        {!ordersLoading && !ordersError && orders.length > 0 && (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="admin-order-id">{order._id}</td>
                    <td>
                      <div>{order.userId?.name || "Customer"}</div>
                      <small className="admin-order-email">
                        {order.userId?.email || ""}
                      </small>
                    </td>
                    <td>
                      {order.products
                        .map((item) => `${item.name} × ${item.quantity}`)
                        .join(", ")}
                    </td>
                    <td>&#8377;{order.totalAmount}</td>
                    <td>
                      {new Date(order.orderDate).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td>
                      <span className="admin-order-status">{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminPage;
