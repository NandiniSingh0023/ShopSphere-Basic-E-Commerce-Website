import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../services/productService";
import "./ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load products. Make sure the backend server is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(trimmedQuery);
    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <section className="container products-page">
      <div className="products-header">
        <div>
          <h1>All Products</h1>
          <p className="products-count">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <div className="search-box">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products by name..."
            aria-label="Search products by name"
            className="search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="btn btn-outline search-clear-btn"
              onClick={() => setSearchQuery("")}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {!loading && !error && categories.length > 1 && (
        <div className="category-filters" role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {loading && <div className="status-box">Loading products...</div>}

      {!loading && error && (
        <div className="error-box" role="alert">
          <p style={{ marginBottom: "0.75rem" }}>{error}</p>
          <button type="button" className="btn btn-primary" onClick={loadProducts}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="empty-products-box" role="status">
          <h2>No products found</h2>
          <p>
            {products.length === 0
              ? "No products exist in the database yet."
              : `No products matched${searchQuery.trim() ? ` "${searchQuery.trim()}"` : ""}${
                  selectedCategory !== "All" ? ` in ${selectedCategory}` : ""
                }.`}
          </p>
          {(searchQuery || selectedCategory !== "All") && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductsPage;
