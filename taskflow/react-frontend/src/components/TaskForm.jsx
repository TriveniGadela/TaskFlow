import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle]       = useState("");
  const [description, setDesc]  = useState("");
  const [status, setStatus]     = useState("todo");
  const [error, setError]       = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!title.trim()) { setError("Title is required."); return; }
    try {
      await onAdd({ title: title.trim(), description, status });
      setTitle(""); setDesc(""); setStatus("todo");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="form-section">
      <h2>Add Task</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
        />
        <textarea
          value={description}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description (optional)"
          rows={2}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button type="submit">Add Task</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}
