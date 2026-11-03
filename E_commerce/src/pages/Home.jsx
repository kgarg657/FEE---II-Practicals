import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-content">
        <p className="small-heading">WELCOME TO PEBBLE MARKET</p>

        <h1>
          Little things.<br />
          <span>Lovely living.</span>
        </h1>

        <p className="home-description">
          Discover simple and beautiful products
          that make your everyday life a little better.
        </p>

        <div className="home-buttons">
          <button onClick={() => navigate("/products")}>
            Explore Products
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/cart")}
          >
            View Cart
          </button>
        </div>
      </div>

      <div className="home-image">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900"
          alt="Beautiful home interior"
        />
      </div>
    </div>
  );
}

export default Home;