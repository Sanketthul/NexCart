import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container page-pad not-found">
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
