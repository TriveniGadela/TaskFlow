import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskApi";
import TaskForm from "../components/TaskForm";
import TaskColumn from "../components/TaskColumn";

const STATUSES = ["todo", "in-progress", "done"];

export default function BoardPage() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  // Fetch all tasks once on mount — this is what useEffect is for:
  // run a side-effect (network call) after the component renders.
  // The empty [] dependency array means "run once, on first render only".
  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks."));
  }, []);

  async function handleAdd(fields) {
    const newTask = await createTask(fields);
    // Append to state — React re-renders only the affected column
    setTasks((prev) => [...prev, newTask]);
  }

  async function handleStatusChange(id, status) {
    const updated = await updateTask(id, { status });
    // Replace the one changed task in state — no full re-fetch needed
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main>
      {error && <p className="error">{error}</p>}
      <TaskForm onAdd={handleAdd} />
      <section className="board">
        {STATUSES.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks.filter((t) => t.status === status)}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        ))}
      </section>
    </main>
  );
}
