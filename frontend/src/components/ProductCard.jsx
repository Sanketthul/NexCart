import { Link } from "react-router-dom";
import { FiStar, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-card-img">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.countInStock === 0 && (
          <span className="badge-outofstock">Out of stock</span>
        )}
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <FiStar className="star-icon" />
          <span>
            {product.rating?.toFixed(1) || "0.0"} ({product.numReviews || 0})
          </span>
        </div>
        <div className="product-card-footer">
          <span className="product-price">₹{product.price.toLocaleString("en-IN")}</span>
          <button
            className="btn-icon"
            onClick={handleAdd}
            disabled={product.countInStock === 0}
            aria-label="Add to cart"
            title="Add to cart"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
