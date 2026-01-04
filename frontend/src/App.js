import React from "react";
import ProductList from "./ProductList";
import OrderForm from "./OrderForm";
import TrackOrder from "./TrackOrder";
import AdminOrders from "./AdminOrders";
import "./App.css";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Bulk Vegetable/Fruit Ordering</h1>
      <ProductList />
      <OrderForm />
      <TrackOrder />
      <AdminOrders />
    </div>
  );
}

export default App;
