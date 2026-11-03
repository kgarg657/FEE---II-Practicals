function ProductCard({ item, handleAdd }) {
  return (
    <div className="product-card">
      <img src={item.image} alt={item.name} />

      <div className="product-details">
        <p className="category">{item.category}</p>

        <h3>{item.name}</h3>

        <div className="product-bottom">
          <h4>₹{item.price}</h4>

          <button onClick={() => handleAdd(item)}>
            Add to Cart +
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;