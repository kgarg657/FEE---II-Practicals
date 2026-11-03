import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/store";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");

  const categories = [
    "All",
    "Home",
    "Accessories",
    "Stationery",
    "Decor"
  ];

  const filteredProducts = products.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  function handleAdd(item) {
    dispatch(addToCart(item));
    setMessage(item.name + " added to cart!");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }

  return (
    <div className="page">
      <div className="page-heading">
        <p className="small-heading">OUR COLLECTION</p>
        <h1>Find your <span>favourites.</span></h1>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="shop-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.map(item => (
          <ProductCard
            key={item.id}
            item={item}
            handleAdd={handleAdd}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="empty-message">No products found.</p>
      )}
    </div>
  );
}

export default Products;