import React, { useEffect, useState } from "react";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products from backend
    fetch("http://localhost:5000/products") // full backend URL
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  return (
  <div className="card">
    <h2>Available Products</h2>
    {products.length === 0 ? (
      <p>Loading products...</p>
    ) : (
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name} - ₹{p.price}</li>
        ))}
      </ul>
    )}
  </div>
);
}

export default ProductList;
