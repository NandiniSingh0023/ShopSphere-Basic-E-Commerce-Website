import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.svg";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="ShopSphere Logo" className="navbar-logo" />
          <span className="navbar-title">ShopSphere</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu} className="nav-link">
            Home
          </NavLink>
          <NavLink to="/products" onClick={closeMenu} className="nav-link">
            Products
          </NavLink>
          <NavLink to="/cart" onClick={closeMenu} className="nav-link nav-cart-link">
            Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>

          {isLoggedIn ? (
            <>
              <NavLink to="/orders" onClick={closeMenu} className="nav-link">
                Orders
              </NavLink>
              <span className="nav-user-greeting">Hi, {user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-outline nav-logout-btn"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu} className="nav-link">
                Login
              </NavLink>
              <NavLink to="/register" onClick={closeMenu} className="nav-link nav-register">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
