import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import Message from "../components/Message";

const Checkout = () => {
  const { cartItems, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const shippingPrice = itemsPrice > 999 ? 0 : 49;
  const totalPrice = itemsPrice + shippingPrice;

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const orderItems = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        qty: item.qty,
      }));

      const { data } = await api.post("/orders", {
        orderItems,
        shippingAddress,
        paymentMethod,
      });

      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container page-pad">
        <Message type="info">Your cart is empty. Add items before checking out.</Message>
      </div>
    );
  }

  return (
    <div className="container page-pad">
      <h1 className="section-title">Checkout</h1>

      {error && <Message type="error">{error}</Message>}

      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h2>Shipping Address</h2>

          <label>
            Street Address
            <input
              type="text"
              name="street"
              required
              value={shippingAddress.street}
              onChange={handleChange}
              placeholder="House no, Street name"
            />
          </label>

          <div className="form-row">
            <label>
              City
              <input
                type="text"
                name="city"
                required
                value={shippingAddress.city}
                onChange={handleChange}
              />
            </label>
            <label>
              State
              <input
                type="text"
                name="state"
                required
                value={shippingAddress.state}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Postal Code
              <input
                type="text"
                name="postalCode"
                required
                value={shippingAddress.postalCode}
                onChange={handleChange}
              />
            </label>
            <label>
              Country
              <input
                type="text"
                name="country"
                required
                value={shippingAddress.country}
                onChange={handleChange}
              />
            </label>
          </div>

          <h2>Payment Method</h2>
          <div className="payment-options">
            {["Cash on Delivery", "UPI", "Credit/Debit Card"].map((method) => (
              <label key={method} className="radio-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                {method}
              </label>
            ))}
          </div>

          <button type="submit" className="btn-primary full-width" disabled={loading}>
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </form>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item._id} className="summary-row small">
              <span>
                {item.name} × {item.qty}
              </span>
              <span>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
            </div>
          ))}
          <hr />
          <div className="summary-row">
            <span>Items</span>
            <span>₹{itemsPrice.toLocaleString("en-IN")}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shippingPrice === 0 ? "Free" : `₹${shippingPrice}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
