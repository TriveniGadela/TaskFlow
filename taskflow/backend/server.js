const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger");
const tasksRouter = require("./routes/tasks");

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use("/api/tasks", tasksRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
