import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";
import { handleImageError } from "../utils/imageFallback";
import "./CartPage.css";

function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalAmount,
  } = useCart();
  const { isLoggedIn } = useAuth();

  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handlePlaceOrder = async () => {
    setOrderError("");
    try {
      setPlacingOrder(true);
      const createdOrder = await placeOrder(cartItems);
      setConfirmedOrder(createdOrder);
      clearCart();
    } catch (err) {
      setOrderError(
        err.response?.data?.message ||
          "Could not place order. Make sure you are logged in and the backend is running."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (confirmedOrder) {
    return (
      <section className="container cart-page">
        <div className="order-confirm-box" role="status">
          <span className="order-confirm-badge">Order Confirmed</span>
          <h1>Thank you for your order!</h1>
          <p>
            Your order <strong>#{confirmedOrder._id}</strong> has been placed
            successfully.
          </p>
          <p className="order-confirm-total">
            Total Paid: &#8377;{confirmedOrder.totalAmount} (Status:{" "}
            {confirmedOrder.status})
          </p>
          <div className="order-confirm-actions">
            <Link to="/orders" className="btn btn-primary">
              View My Orders
            </Link>
            <Link to="/products" className="btn btn-outline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="container cart-page">
        <div className="empty-cart-box">
          <h1>Your Shopping Cart is Empty</h1>
          <p>Looks like you haven&apos;t added any products yet.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container cart-page">
      <div className="cart-header">
        <h1>Shopping Cart ({totalItems} items)</h1>
        <button type="button" className="btn btn-outline" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <article key={item._id} className="cart-item-card">
              <img
                src={item.image}
                alt={item.name}
                onError={handleImageError}
                className="cart-item-image"
              />

              <div className="cart-item-info">
                <Link to={`/products/${item._id}`} className="cart-item-name">
                  {item.name}
                </Link>
                <p className="cart-item-price">Price: &#8377;{item.price}</p>
                <p className="cart-item-subtotal">
                  Subtotal: &#8377;{item.price * item.quantity}
                </p>
              </div>

              <div className="cart-item-controls">
                <div className="qty-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    disabled={
                      item.stock !== undefined && item.quantity >= item.stock
                    }
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary-card">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total Amount</span>
            <span>&#8377;{totalAmount}</span>
          </div>

          {orderError && (
            <p className="order-error-msg" role="alert">
              {orderError}
            </p>
          )}

          {isLoggedIn ? (
            <button
              type="button"
              className="btn btn-primary checkout-btn"
              disabled={placingOrder}
              onClick={handlePlaceOrder}
            >
              {placingOrder ? "Placing Order..." : "Place Order"}
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary checkout-btn">
              Login to Place Order
            </Link>
          )}

          <p className="summary-note">
            Demo project checkout — no real payment required.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;
