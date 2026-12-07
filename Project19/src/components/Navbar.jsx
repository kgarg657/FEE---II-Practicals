
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>ShowSpot</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/favourites">Favourites</Link>
      </div>
    </nav>
  );
}

export default Navbar;
