import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "../redux/store";

import CartItem from "../components/CartItem";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(state => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your cart is empty!</h1>
        <p>Looks like you haven't added anything yet.</p>

        <button onClick={() => navigate("/products")}>
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-heading">
        <p className="small-heading">YOUR SHOPPING BAG</p>
        <h1>Shopping <span>Cart.</span></h1>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map(item => (
            <CartItem
              key={item.id}
              item={item}
              increase={id => dispatch(increaseQuantity(id))}
              decrease={id => dispatch(decreaseQuantity(id))}
              remove={id => dispatch(removeFromCart(id))}
            />
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <p>
            Total Items:
            <strong>{totalItems}</strong>
          </p>

          <p>
            Delivery:
            <strong>Free</strong>
          </p>

          <hr />

          <h3>Total: ₹{totalPrice}</h3>

          <button onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>

          <button
            className="clear-btn"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;