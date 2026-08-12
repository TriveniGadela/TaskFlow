const router = require("express").Router();
const store = require("../data/tasks");

const VALID_STATUSES = ["todo", "in-progress", "done"];

router.get("/", (req, res) => res.json(store.getAll()));

router.get("/:id", (req, res) => {
  const task = store.getById(Number(req.params.id));
  task ? res.json(task) : res.status(404).json({ error: "Task not found" });
});

router.post("/", (req, res) => {
  const { title, description = "", status = "todo" } = req.body;
  if (!title?.trim()) return res.status(400).json({ error: "Title is required" });
  if (!VALID_STATUSES.includes(status)) return res.status(400).json({ error: "Invalid status" });
  res.status(201).json(store.create({ title: title.trim(), description, status }));
});

router.put("/:id", (req, res) => {
  const { title, description, status } = req.body;
  if (title !== undefined && !title.trim()) return res.status(400).json({ error: "Title cannot be empty" });
  if (status && !VALID_STATUSES.includes(status)) return res.status(400).json({ error: "Invalid status" });
  const task = store.update(Number(req.params.id), {
    ...(title !== undefined && { title: title.trim() }),
    ...(description !== undefined && { description }),
    ...(status && { status }),
  });
  task ? res.json(task) : res.status(404).json({ error: "Task not found" });
});

router.delete("/:id", (req, res) => {
  store.remove(Number(req.params.id))
    ? res.status(200).json({ message: "Deleted" })
    : res.status(404).json({ error: "Task not found" });
});

module.exports = router;
