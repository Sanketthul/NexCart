import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiStar, FiMinus, FiPlus } from "react-icons/fi";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import Message from "../components/Message";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { userInfo } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError(err.response?.data?.message || "Product not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError("");
    setReviewSuccess("");
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      setReviewSuccess("Review submitted, thank you!");
      setComment("");
      setRating(5);
      fetchProduct();
    } catch (err) {
      setReviewError(err.response?.data?.message || "Could not submit review");
    }
  };

  if (loading) return <Loader />;
  if (error)
    return (
      <div className="container page-pad">
        <Message type="error">{error}</Message>
      </div>
    );
  if (!product) return null;

  return (
    <div className="container page-pad">
      <div className="product-detail">
        <div className="product-detail-img">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>

          <div className="product-rating">
            <FiStar className="star-icon" />
            <span>
              {product.rating?.toFixed(1) || "0.0"} ({product.numReviews}{" "}
              reviews)
            </span>
          </div>

          <p className="product-detail-desc">{product.description}</p>

          <div className="product-detail-price">
            ₹{product.price.toLocaleString("en-IN")}
          </div>

          <p className={product.countInStock > 0 ? "in-stock" : "out-stock"}>
            {product.countInStock > 0
              ? `In stock (${product.countInStock} available)`
              : "Out of stock"}
          </p>

          {product.countInStock > 0 && (
            <div className="qty-selector">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <FiMinus />
              </button>
              <span>{qty}</span>
              <button
                onClick={() =>
                  setQty((q) => Math.min(product.countInStock, q + 1))
                }
                aria-label="Increase quantity"
              >
                <FiPlus />
              </button>
            </div>
          )}

          <button
            className="btn-primary"
            disabled={product.countInStock === 0}
            onClick={handleAddToCart}
          >
            {product.countInStock === 0 ? "Out of stock" : "Add to cart"}
          </button>

          <div className="product-meta">
            <p>
              <strong>Brand:</strong> {product.brand}
            </p>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Customer Reviews</h2>

        {product.reviews.length === 0 && (
          <Message type="info">No reviews yet. Be the first to review!</Message>
        )}

        <div className="reviews-list">
          {product.reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <strong>{review.name}</strong>
                <span className="review-rating">
                  <FiStar className="star-icon" /> {review.rating}
                </span>
              </div>
              <p>{review.comment}</p>
              <span className="review-date">
                {new Date(review.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>

        <div className="review-form-wrap">
          <h3>Write a review</h3>
          {!userInfo ? (
            <Message type="info">
              Please log in to write a review.
            </Message>
          ) : (
            <form onSubmit={handleReviewSubmit} className="review-form">
              {reviewError && <Message type="error">{reviewError}</Message>}
              {reviewSuccess && (
                <Message type="success">{reviewSuccess}</Message>
              )}
              <label>
                Rating
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  <option value={5}>5 - Excellent</option>
                  <option value={4}>4 - Good</option>
                  <option value={3}>3 - Average</option>
                  <option value={2}>2 - Poor</option>
                  <option value={1}>1 - Terrible</option>
                </select>
              </label>
              <label>
                Comment
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience with this product..."
                />
              </label>
              <button type="submit" className="btn-primary">
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
