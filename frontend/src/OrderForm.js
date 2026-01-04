import React, { useState, useEffect } from "react";

function OrderForm() {
  const [products, setProducts] = useState([]);
  const [buyerName, setBuyerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState("");
  const [orderId, setOrderId] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch products from backend
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!buyerName || !productName || !quantity || !address) {
      setMessage("Please fill all fields");
      return;
    }

    fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        buyer_name: buyerName,
        product_name: productName,
        quantity,
        address,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.orderId) {
          setOrderId(data.orderId);
          setMessage(`Order placed successfully! Order ID: ${data.orderId}`);
          // Reset form
          setBuyerName("");
          setProductName("");
          setQuantity(1);
          setAddress("");
        } else if (data.error) {
          setMessage(data.error);
        }
      })
      .catch((err) => setMessage("Error placing order"));
  };

  return (
<div className="card">      
    <h2>Place Your Order</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Buyer Name:</label>
          <input
            type="text"
            value={buyerName}
            onChange={(e) => setBuyerName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Product:</label>
          <select
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          >
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} - ₹{p.price}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Quantity:</label>
          <input
            type="number"
            value={quantity}
            min="1"
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Address:</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit">Place Order</button>
      </form>
      {message && <p>{message}</p>}
      {orderId && <p>Your Order ID: {orderId}</p>}
    </div>
  );
}

export default OrderForm;
