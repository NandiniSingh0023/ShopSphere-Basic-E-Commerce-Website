import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchMyOrders } from "../services/orderService";
import "./OrdersPage.css";

function OrdersPage() {
  const { isLoggedIn } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchMyOrders();
      setOrders(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not load your orders. Make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      loadOrders();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <section className="container orders-page">
        <div className="status-box">
          <h1>My Orders</h1>
          <p style={{ margin: "0.5rem 0 1.25rem" }}>
            Please log in to view your previous orders.
          </p>
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container orders-page">
      <div className="orders-header">
        <h1>My Orders</h1>
        <button type="button" className="btn btn-outline" onClick={loadOrders}>
          Refresh
        </button>
      </div>

      {loading && <div className="status-box">Loading your orders...</div>}

      {!loading && error && (
        <div className="error-box" role="alert">
          <p style={{ marginBottom: "0.75rem" }}>{error}</p>
          <button type="button" className="btn btn-primary" onClick={loadOrders}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="status-box">
          <p style={{ marginBottom: "1rem" }}>
            You haven&apos;t placed any orders yet.
          </p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="orders-list">
          {orders.map((order) => (
            <article key={order._id} className="order-card">
              <div className="order-card-top">
                <div>
                  <p className="order-id">Order #{order._id}</p>
                  <p className="order-date">
                    Placed on{" "}
                    {new Date(order.orderDate).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>

                <span className="order-status-badge">{order.status}</span>
              </div>

              <ul className="order-items-list">
                {order.products.map((item, index) => (
                  <li key={`${order._id}-${item.productId}-${index}`} className="order-item-row">
                    <span>
                      {item.name} &times; {item.quantity}
                    </span>
                    <span>&#8377;{item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>

              <div className="order-card-total">
                <span>Total Amount</span>
                <span>&#8377;{order.totalAmount}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default OrdersPage;
