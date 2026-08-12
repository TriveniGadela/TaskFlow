const express = require("express");
const cors = require("cors");
const path = require("path");
const logger = require("./middleware/logger");
const tasksRouter = require("./routes/tasks");

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/tasks", tasksRouter);

// 404 for unknown API routes
app.use("/api", (req, res) => res.status(404).json({ error: "Route not found" }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(5000, () => console.log("TaskFlow running at http://localhost:5000"));
