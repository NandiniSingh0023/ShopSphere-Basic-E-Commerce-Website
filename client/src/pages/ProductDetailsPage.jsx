import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { fetchProductById } from "../services/productService";
import { handleImageError } from "../utils/imageFallback";
import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  const { id } = useParams();
  const { cartItems, addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedMessage, setAddedMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setAddedMessage("");
        const data = await fetchProductById(id);
        if (isMounted) {
          setProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Could not load product details. Check the product link or backend server."
          );
          setProduct(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="container product-details-page">
        <div className="status-box">Loading product details...</div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="container product-not-found">
        <h1>Product Not Found</h1>
        <p>{error || "Sorry, we could not find the product you requested."}</p>
        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </section>
    );
  }

  const cartItem = cartItems.find((item) => item._id === product._id);
  const inCartQty = cartItem ? cartItem.quantity : 0;
  const reachedMaxStock = product.stock > 0 && inCartQty >= product.stock;

  const handleAddToCart = () => {
    if (reachedMaxStock) {
      setAddedMessage(`You already have all ${product.stock} available in your cart.`);
      return;
    }

    addToCart(product, 1);
    setAddedMessage(`Added "${product.name}" to your cart!`);
  };

  return (
    <section className="container product-details-page">
      <Link to="/products" className="back-link">
        &larr; Back to Products
      </Link>

      <div className="product-details-card">
        <div className="product-details-image-box">
          <img
            src={product.image}
            alt={product.name}
            onError={handleImageError}
            className="product-details-image"
          />
        </div>

        <div className="product-details-info">
          <span className="product-details-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-details-price">&#8377;{product.price}</p>
          <p className="product-details-description">{product.description}</p>

          <p
            className={`product-details-stock ${
              product.stock > 0 ? "in-stock" : "out-of-stock"
            }`}
          >
            {product.stock > 0
              ? `In Stock (${product.stock} available)`
              : "Out of Stock"}
          </p>

          <div className="product-details-actions">
            <button
              type="button"
              className="btn btn-primary add-cart-btn"
              disabled={product.stock === 0 || reachedMaxStock}
              onClick={handleAddToCart}
            >
              {product.stock === 0
                ? "Out of Stock"
                : reachedMaxStock
                ? "Max Stock in Cart"
                : "Add to Cart"}
            </button>

            {inCartQty > 0 && (
              <Link to="/cart" className="btn btn-outline">
                Go to Cart ({inCartQty})
              </Link>
            )}
          </div>

          {addedMessage && (
            <p className="added-feedback" role="status">
              {addedMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
