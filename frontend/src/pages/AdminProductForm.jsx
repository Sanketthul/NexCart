import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Message from "../components/Message";
import Loader from "../components/Loader";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  category: "",
  brand: "",
  countInStock: "",
};

const AdminProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setForm({
          name: data.name,
          description: data.description,
          price: data.price,
          image: data.image,
          category: data.category,
          brand: data.brand,
          countInStock: data.countInStock,
        });
      } catch (err) {
        setError(err.response?.data?.message || "Could not load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      ...form,
      price: Number(form.price),
      countInStock: Number(form.countInStock),
    };

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
      } else {
        await api.post("/products", payload);
      }
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save product");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container page-pad">
      <h1 className="section-title">
        {isEdit ? "Edit Product" : "Add New Product"}
      </h1>

      {error && <Message type="error">{error}</Message>}

      <form onSubmit={handleSubmit} className="checkout-form" style={{ maxWidth: 600 }}>
        <label>
          Product Name
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            required
            rows={4}
            value={form.description}
            onChange={handleChange}
          />
        </label>

        <div className="form-row">
          <label>
            Price (₹)
            <input
              type="number"
              name="price"
              required
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
            />
          </label>
          <label>
            Stock Quantity
            <input
              type="number"
              name="countInStock"
              required
              min="0"
              value={form.countInStock}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Category
            <input
              type="text"
              name="category"
              required
              value={form.category}
              onChange={handleChange}
              placeholder="e.g. Electronics"
            />
          </label>
          <label>
            Brand
            <input
              type="text"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="e.g. Generic"
            />
          </label>
        </div>

        <label>
          Image URL
          <input
            type="text"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </label>

        <button type="submit" className="btn-primary full-width" disabled={saving}>
          {saving ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AdminProductForm;
