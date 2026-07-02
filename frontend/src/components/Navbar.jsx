import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX } from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

import "./Navbar.css";

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { itemsCount } = useCart();

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(search.trim() ? `/?keyword=${search.trim()}` : "/");
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* ================= Logo ================= */}

        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          NEX<span>CART</span>
        </Link>

        {/* ============== Navigation ============== */}

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Home
          </NavLink>

          <NavLink
            to="/our-story"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Our Story
          </NavLink>

          {userInfo?.role === "admin" && (
            <NavLink
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Dashboard
            </NavLink>
          )}
        </nav>

        {/* ============== Right Side ============== */}

        <div className="navbar-right">
          {/* Search */}

          <form className="search-form" onSubmit={handleSearch}>
            <FiSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          {/* Cart */}

          <Link
            to="/cart"
            className="icon-button"
            onClick={() => setMenuOpen(false)}
          >
            <FiShoppingCart size={22} />

            {itemsCount > 0 && <span className="cart-badge">{itemsCount}</span>}
          </Link>

          {/* User */}

          {userInfo ? (
            <div className="user-menu">
              <button className="user-trigger">
                <FiUser size={20} />

                <span>{userInfo.name.split(" ")[0]}</span>
              </button>

              <div className="user-dropdown">
                <Link to="/profile" onClick={() => setMenuOpen(false)}>
                  My Profile
                </Link>

                <Link to="/orders" onClick={() => setMenuOpen(false)}>
                  My Orders
                </Link>

                {userInfo.role === "admin" && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)}>
                    Admin Dashboard
                  </Link>
                )}

                <button onClick={handleLogout}>Logout</button>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="icon-button login-btn"
              onClick={() => setMenuOpen(false)}
            >
              <FiUser size={20} />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile */}

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
