const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h3 className="footer-brand">
            NEX
            <span
              className="brand-mark"
              style={{
                color: "#5b5bd6",
                fontWeight: "900",
              }}
            >
              CART
            </span>
          </h3>
          <p>Everything you need, delivered to your door.</p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <p>All Products</p>
          <p>New Arrivals</p>
          <p>Best Sellers</p>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <p>Track Order</p>
          <p>Returns</p>
          <p>Contact Us</p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} NEXCART. Built with the MERN stack.
      </div>
    </footer>
  );
};

export default Footer;
