const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to SQLite database
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("Connected to SQLite database");
  }
});

// Create Products table
db.run(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price REAL
  )
`);

// Create Orders table
db.run(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_name TEXT,
    product_name TEXT,
    quantity INTEGER,
    address TEXT,
    status TEXT DEFAULT 'Pending'
  )
`);

// Insert sample products (runs only once)
db.run(`
  INSERT INTO products (name, price)
  SELECT 'Tomato', 30
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Tomato')
`);

db.run(`
  INSERT INTO products (name, price)
  SELECT 'Potato', 25
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Potato')
`);

db.run(`
  INSERT INTO products (name, price)
  SELECT 'Onion', 40
  WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Onion')
`);


// Home route
app.get("/", (req, res) => {
  res.send("Backend with Database is working!");
});

app.get("/products", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Place a new order
app.post("/orders", (req, res) => {
  const { buyer_name, product_name, quantity, address } = req.body;

  if (!buyer_name || !product_name || !quantity || !address) {
    return res.status(400).json({ error: "All fields are required" });
  }

  db.run(
    `INSERT INTO orders (buyer_name, product_name, quantity, address)
     VALUES (?, ?, ?, ?)`,
    [buyer_name, product_name, quantity, address],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ orderId: this.lastID });
      }
    }
  );
});

// Track order status by Order ID
app.get("/orders/:id", (req, res) => {
  const orderId = req.params.id;

  db.get(
    "SELECT status FROM orders WHERE id = ?",
    [orderId],
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (!row) {
        res.status(404).json({ error: "Order not found" });
      } else {
        res.json({ status: row.status });
      }
    }
  );
});

// Admin: View all orders
app.get("/admin/orders", (req, res) => {
  db.all("SELECT * FROM orders", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Admin: Update order status to Delivered
app.put("/admin/orders/:id", (req, res) => {
  const orderId = req.params.id;

  db.run(
    "UPDATE orders SET status = 'Delivered' WHERE id = ?",
    [orderId],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: "Order not found" });
      } else {
        res.json({ message: "Order marked as Delivered" });
      }
    }
  );
});


// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
