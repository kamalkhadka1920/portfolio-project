const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database("database.db");

db.run(
  "CREATE TABLE IF NOT EXISTS messages (name TEXT, email TEXT, message TEXT)"
);

app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    db.run(
      "INSERT INTO messages VALUES (?, ?, ?)",
      [name, email, message]
    );

    res.send("Message Saved Successfully");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});