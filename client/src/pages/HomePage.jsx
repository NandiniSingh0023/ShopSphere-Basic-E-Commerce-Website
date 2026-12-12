import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../services/productService";
import "./HomePage.css";

function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchProducts();
        if (isMounted) {
          setFeaturedProducts(data.slice(0, 4));
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Could not load featured products. Make sure the backend server is running on port 5000."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadFeaturedProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="home-page">
      {/* Welcome / Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <span className="hero-badge">Welcome to ShopSphere</span>
          <h1>Everyday Essentials, Delivered Simply</h1>
          <p>
            Browse electronics, accessories, and daily must-haves at student-friendly prices.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
            <Link to="/register" className="btn btn-outline">
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container featured-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="section-link">
            View All &rarr;
          </Link>
        </div>

        {loading && <div className="status-box">Loading featured products...</div>}

        {!loading && error && (
          <div className="error-box" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && featuredProducts.length === 0 && (
          <div className="status-box">
            No products available yet. Seed or add products from the Admin Panel.
          </div>
        )}

        {!loading && !error && featuredProducts.length > 0 && (
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
