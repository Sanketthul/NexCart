import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Message from "../components/Message";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  const page = Number(searchParams.get("page")) || 1;
  const categoryParam = searchParams.get("category") || "All";

  const [data, setData] = useState({ products: [], page: 1, pages: 1 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/products/categories/all");
        setCategories(data);
      } catch (err) {
        // non critical
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/products", {
          params: { keyword, page, category: categoryParam },
        });
        setData(data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Could not load products. Is the backend server running?"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, page, categoryParam]);

  const handleCategoryClick = (cat) => {
    const params = {};
    if (keyword) params.keyword = keyword;
    if (cat !== "All") params.category = cat;
    setSearchParams(params);
  };

  const goToPage = (p) => {
    const params = Object.fromEntries(searchParams);
    params.page = p;
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container page-pad">
      {!keyword && (
        <div className="hero">
          <div className="hero-text">
            <h1>
              Shop smarter. <span className="accent">Live better.</span>
            </h1>
            <p>
              Quality products, honest prices, and fast delivery — all in one
              place.
            </p>
          </div>
        </div>
      )}

      <div className="category-bar">
        <button
          className={categoryParam === "All" ? "chip active" : "chip"}
          onClick={() => handleCategoryClick("All")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={categoryParam === cat ? "chip active" : "chip"}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {keyword && (
        <h2 className="section-title">
          Search results for "{keyword}"{" "}
          <span className="result-count">({data.total || 0})</span>
        </h2>
      )}

      {loading ? (
        <Loader />
      ) : error ? (
        <Message type="error">{error}</Message>
      ) : data.products.length === 0 ? (
        <Message type="info">No products found.</Message>
      ) : (
        <>
          <div className="product-grid">
            {data.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {data.pages > 1 && (
            <div className="pagination">
              {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={p === data.page ? "page-btn active" : "page-btn"}
                  onClick={() => goToPage(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
