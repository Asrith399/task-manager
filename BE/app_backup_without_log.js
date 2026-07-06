const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

console.log("App starting...");

// ✅ DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Apple@123",
  database: "tasksdb"
});

db.connect(err => {
  if (err) {
    console.log("DB ERROR:", err);
  } else {
    console.log("Connected to DB ✅");
  }
});

// ✅ Test route
app.get("/", (req, res) => {
  res.send("API Running ✅");
});

// ✅ Get tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// ✅ Add task
app.post("/tasks", (req, res) => {
  const { task } = req.body;
  db.query("INSERT INTO tasks (task) VALUES (?)", [task], (err) => {
    if (err) return res.send(err);
    res.send("Task added");
  });
});

// ✅ START SERVER (THIS WAS MISSING 🔥)
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});