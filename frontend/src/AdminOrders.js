import React, { useEffect, useState } from "react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch all orders from backend
  const fetchOrders = () => {
    fetch("http://localhost:5000/admin/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log("Fetch error:", err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = (orderId) => {
    fetch(`http://localhost:5000/admin/orders/${orderId}`, {
      method: "PUT",
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        fetchOrders(); // Refresh orders list
      })
      .catch((err) => setMessage("Error updating status"));
  };

  return (
 <div className="card" style={{ width: "700px" }}>      <h2>Admin Orders</h2>
      {message && <p>{message}</p>}
      <table border="1" cellPadding="5" cellSpacing="0" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Buyer Name</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Address</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.buyer_name}</td>
              <td>{o.product_name}</td>
              <td>{o.quantity}</td>
              <td>{o.address}</td>
              <td>{o.status}</td>
              <td>
                {o.status === "Pending" && (
                  <button onClick={() => handleUpdateStatus(o.id)}>Mark Delivered</button>
                )}
                {o.status === "Delivered" && <span>✓</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;
