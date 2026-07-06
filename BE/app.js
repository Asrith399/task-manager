const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const fs = require("fs");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(express.json());

console.log("App starting...");

// ✅ Ensure logs folder exists
if (!fs.existsSync("./logs")) {
  fs.mkdirSync("./logs");
}

// ✅ Setup log streams
const accessLogStream = fs.createWriteStream("./logs/access.log", { flags: "a" });
const appLogStream = "./logs/app.log";

// ✅ HTTP request logging
app.use(morgan("combined", { stream: accessLogStream }));

// ✅ DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Careful@399",
  database: "tasksdb"
});

db.connect(err => {
  if (err) {
    console.log("DB ERROR:", err);
    fs.appendFileSync(appLogStream, `DB ERROR: ${err}\n`);
  } else {
    console.log("Connected to DB ✅");
    fs.appendFileSync(appLogStream, "Connected to DB\n");
  }
});

// ✅ Test route
app.get("/", (req, res) => {
  res.send("API Running ✅");
});

// ✅ Get tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      fs.appendFileSync(appLogStream, `GET /tasks ERROR: ${err}\n`);
      return res.send(err);
    }
    res.json(result);
  });
});

// ✅ Add task
app.post("/tasks", (req, res) => {
  const { task } = req.body;

  console.log("New Task:", task);
  fs.appendFileSync(appLogStream, `Task Added: ${task}\n`);

  db.query("INSERT INTO tasks (task) VALUES (?)", [task], (err) => {
    if (err) {
      fs.appendFileSync(appLogStream, `INSERT ERROR: ${err}\n`);
      return res.send(err);
    }
    res.send("Task added");
  });
});

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
  fs.appendFileSync(appLogStream, "Server started on port 5000\n");
});