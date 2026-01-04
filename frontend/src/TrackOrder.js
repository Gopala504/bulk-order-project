import React, { useState } from "react";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderId) {
      setMessage("Please enter an Order ID");
      return;
    }

    fetch(`http://localhost:5000/orders/${orderId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setStatus(data.status);
          setMessage("");
        } else if (data.error) {
          setStatus(null);
          setMessage(data.error);
        }
      })
      .catch((err) => {
        setStatus(null);
        setMessage("Error fetching order status");
      });
  };

  return (
<div className="card">
          <h2>Track Your Order</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Order ID:</label>
          <input
            type="number"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            required
          />
        </div>
        <button type="submit">Check Status</button>
      </form>
      {status && <p>Order Status: {status}</p>}
      {message && <p>{message}</p>}
    </div>
  );
}

export default TrackOrder;
