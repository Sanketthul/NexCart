import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import api from "../api/axios";
import Loader from "../components/Loader";
import Message from "../components/Message";

const AdminDashboard = () => {
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    const { data } = await api.get("/products", { params: { limit: 100 } });
    setProducts(data.products);
  };

  const fetchOrders = async () => {
    const { data } = await api.get("/orders");
    setOrders(data);
  };

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      await Promise.all([fetchProducts(), fetchOrders()]);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete product");
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      const { data } = await api.put(`/orders/${orderId}/status`, { status });
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: data.status } : o))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Could not update order status");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container page-pad">
      <h1 className="section-title">Admin Dashboard</h1>

      {error && <Message type="error">{error}</Message>}

      <div className="admin-tabs">
        <button
          className={tab === "products" ? "tab active" : "tab"}
          onClick={() => setTab("products")}
        >
          Products ({products.length})
        </button>
        <button
          className={tab === "orders" ? "tab active" : "tab"}
          onClick={() => setTab("orders")}
        >
          Orders ({orders.length})
        </button>
      </div>

      {tab === "products" && (
        <div className="admin-section">
          <div className="admin-section-header">
            <h2>All Products</h2>
            <Link to="/admin/products/new" className="btn-primary">
              <FiPlus /> Add Product
            </Link>
          </div>

          <div className="orders-table-wrap">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <img src={p.image} alt={p.name} className="table-thumb" />
                    </td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>₹{p.price.toLocaleString("en-IN")}</td>
                    <td>{p.countInStock}</td>
                    <td className="table-actions">
                      <Link to={`/admin/products/${p._id}/edit`} className="btn-icon">
                        <FiEdit2 />
                      </Link>
                      <button
                        className="btn-icon danger"
                        onClick={() => handleDeleteProduct(p._id)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="admin-section">
          <h2>All Orders</h2>
          <div className="orders-table-wrap">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order._id.slice(-8).toUpperCase()}</td>
                    <td>{order.user?.name || "Deleted user"}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>₹{order.totalPrice.toLocaleString("en-IN")}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className={`status-select status-${order.status.toLowerCase()}`}
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
