import React, { useState } from "react";
import "./App.css"; // for styling

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch products on button click
  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Clear products from UI
  const clearProducts = () => {
    setProducts([]);
  };

  return (
    <div className="app">
      <h1>FakeStore Product Cards</h1>

      <div className="buttons">
        <button onClick={fetchProducts} disabled={loading}>
          {loading ? "Loading..." : "Load Products"}
        </button>
        {products.length > 0 && (
          <button onClick={clearProducts} className="clear-btn">
            Clear Products
          </button>
        )}
      </div>

      {error && <p className="error">Error: {error}</p>}
      {!loading && products.length === 0 && !error && (
        <p>No products available. Click "Load Products".</p>
      )}

      <div className="grid">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
