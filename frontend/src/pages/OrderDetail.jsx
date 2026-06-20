import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import Message from "../components/Message";

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || "Order not found");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Loader />;
  if (error)
    return (
      <div className="container page-pad">
        <Message type="error">{error}</Message>
      </div>
    );
  if (!order) return null;

  return (
    <div className="container page-pad">
      <h1 className="section-title">
        Order <span className="result-count">#{order._id.slice(-8).toUpperCase()}</span>
      </h1>

      <div className="checkout-layout">
        <div className="order-detail-main">
          <div className="order-block">
            <h2>Shipping</h2>
            <p>
              {order.shippingAddress.street}, {order.shippingAddress.city},{" "}
              {order.shippingAddress.state} {order.shippingAddress.postalCode},{" "}
              {order.shippingAddress.country}
            </p>
            <span className={`status-pill status-${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>

          <div className="order-block">
            <h2>Payment Method</h2>
            <p>{order.paymentMethod}</p>
            <p>{order.isPaid ? "Paid" : "Payment pending (Cash on Delivery)"}</p>
          </div>

          <div className="order-block">
            <h2>Order Items</h2>
            <div className="cart-items">
              {order.orderItems.map((item) => (
                <div key={item._id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <Link to={`/product/${item.product}`}>{item.name}</Link>
                  </div>
                  <span>
                    {item.qty} × ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="cart-item-subtotal">
                    ₹{(item.qty * item.price).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Items</span>
            <span>₹{order.itemsPrice.toLocaleString("en-IN")}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {order.shippingPrice === 0 ? "Free" : `₹${order.shippingPrice}`}
            </span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{order.totalPrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
