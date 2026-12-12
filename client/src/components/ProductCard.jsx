import { Link } from "react-router-dom";
import { handleImageError } from "../utils/imageFallback";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        src={product.image}
        alt={product.name}
        onError={handleImageError}
        className="product-card-image"
      />
      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-price">&#8377;{product.price}</p>
        <Link
          to={`/products/${product._id}`}
          className="btn btn-outline product-card-btn"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
