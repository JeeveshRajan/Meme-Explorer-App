import React, { useState } from "react";

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      console.log("Products Data:", data); // ✅ print to console
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Fetch and Print Products</h1>
      <button onClick={fetchProducts} disabled={loading}>
        {loading ? "Fetching..." : "Fetch Products"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      <p style={{ marginTop: "20px" }}>
        Open the browser console to view fetched products.
      </p>
    </div>
  );
}

export default App;
