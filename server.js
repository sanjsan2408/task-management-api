const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./task3.db', (err) => {
  if (err) {
    console.log("Database error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.run(`CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT
)`);

app.get('/', (req, res) => {
  res.json({ message: "Task 3 server is running" });
});

// POST - create new item
app.post('/items', (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }
  db.run(
    `INSERT INTO items (name, description) VALUES (?, ?)`,
    [name, description],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, name, description });
    }
  );
});

// GET - all items
app.get('/items', (req, res) => {
  db.all(`SELECT * FROM items`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
// GET - single item by id
app.get('/items/:id', (req, res) => {
  db.get(`SELECT * FROM items WHERE id = ?`, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Item not found" });
    res.json(row);
  });
});

// PUT - update item
app.put('/items/:id', (req, res) => {
  const { name, description } = req.body;
  db.run(
    `UPDATE items SET name = ?, description = ? WHERE id = ?`,
    [name, description, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: "Item not found" });
      res.json({ id: Number(req.params.id), name, description });
    }
  );
});

// DELETE - delete item
app.delete('/items/:id', (req, res) => {
  db.run(`DELETE FROM items WHERE id = ?`, [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  });
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});