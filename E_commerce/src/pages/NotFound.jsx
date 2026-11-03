import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="empty-cart">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, this page does not exist.</p>

      <Link to="/" className="home-link">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;