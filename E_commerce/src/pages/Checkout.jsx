import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/store";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(state => state.cart.items);

  const [placed, setPlaced] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0 && !placed) {
    return (
      <div className="empty-cart">
        <h1>Your cart is empty!</h1>

        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="empty-cart">
        <h1>Order Placed!</h1>
        <p>Thank you for shopping with Pebble Market.</p>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Order Summary</h1>

      {cartItems.map(item => (
        <p key={item.id}>
          {item.name} × {item.quantity}
          <span>₹{item.price * item.quantity}</span>
        </p>
      ))}

      <h2>Total: ₹{total}</h2>

      <button onClick={() => {
        dispatch(clearCart());
        setPlaced(true);
      }}>
        Place Order
      </button>

      <button
        className="secondary-btn"
        onClick={() => navigate("/cart")}
      >
        Back to Cart
      </button>
    </div>
  );
}

export default Checkout;