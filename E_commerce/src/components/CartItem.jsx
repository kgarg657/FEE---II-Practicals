function CartItem({ item, increase, decrease, remove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-info">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>

        <div className="quantity">
          <button onClick={() => decrease(item.id)}>−</button>

          <span>{item.quantity}</span>

          <button onClick={() => increase(item.id)}>+</button>
        </div>

        <button
          className="remove-btn"
          onClick={() => remove(item.id)}
        >
          Remove
        </button>
      </div>

      <h3>₹{item.price * item.quantity}</h3>
    </div>
  );
}

export default CartItem;