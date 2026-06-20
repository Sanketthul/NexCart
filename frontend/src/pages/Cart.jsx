import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiMinus, FiPlus } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Message from "../components/Message";

const Cart = () => {
  const { cartItems, updateQty, removeFromCart, itemsPrice } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!userInfo) {
      navigate("/login?redirect=/checkout");
    } else {
      navigate("/checkout");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container page-pad">
        <h1 className="section-title">Your Cart</h1>
        <Message type="info">
          Your cart is empty.{" "}
          <Link to="/" className="link-inline">
            Continue shopping
          </Link>
        </Message>
      </div>
    );
  }

  return (
    <div className="container page-pad">
      <h1 className="section-title">Your Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <Link to={`/product/${item._id}`}>{item.name}</Link>
                <span className="cart-item-price">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="qty-selector small">
                <button
                  onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                  aria-label="Decrease quantity"
                >
                  <FiMinus />
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() =>
                    updateQty(
                      item._id,
                      Math.min(item.countInStock, item.qty + 1)
                    )
                  }
                  aria-label="Increase quantity"
                >
                  <FiPlus />
                </button>
              </div>

              <span className="cart-item-subtotal">
                ₹{(item.price * item.qty).toLocaleString("en-IN")}
              </span>

              <button
                className="btn-remove"
                onClick={() => removeFromCart(item._id)}
                aria-label="Remove item"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>
              Items (
              {cartItems.reduce((acc, item) => acc + item.qty, 0)})
            </span>
            <span>₹{itemsPrice.toLocaleString("en-IN")}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{itemsPrice > 999 ? "Free" : "₹49"}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>
              ₹
              {(itemsPrice + (itemsPrice > 999 ? 0 : 49)).toLocaleString(
                "en-IN"
              )}
            </span>
          </div>
          <button className="btn-primary full-width" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
