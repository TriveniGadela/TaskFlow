import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTask, updateTask, deleteTask } from "../api/taskApi";

const STATUS_LABELS = { todo: "To Do", "in-progress": "In Progress", done: "Done" };
const STATUS_COLORS = { todo: "#f59e0b", "in-progress": "#3b82f6", done: "#10b981" };

export default function TaskDetailPage() {
  const { id } = useParams();       // React Router gives us the :id from the URL
  const navigate = useNavigate();
  const [task, setTask]     = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError]   = useState("");
  const [saved, setSaved]   = useState(false);

  useEffect(() => {
    getTask(id)
      .then((t) => { setTask(t); setStatus(t.status); })
      .catch(() => setError("Task not found."));
  }, [id]);

  async function handleStatusSave() {
    const updated = await updateTask(id, { status });
    setTask(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleDelete() {
    await deleteTask(id);
    navigate("/");
  }

  if (error) return <main><p className="error" style={{padding:"32px"}}>{error}</p></main>;
  if (!task)  return <main><p style={{padding:"32px"}}>Loading...</p></main>;

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: "0 16px" }}>
      <button className="btn-back" onClick={() => navigate("/")}>← Back to Board</button>

      <div className="detail-card">
        <h2>{task.title}</h2>
        {task.description && <p className="card-desc">{task.description}</p>}

        <p className="card-meta">
          Created: {new Date(task.createdAt).toLocaleString()}
        </p>

        <span
          className="status-badge"
          style={{ background: STATUS_COLORS[task.status] }}
        >
          {STATUS_LABELS[task.status]}
        </span>

        <div className="detail-actions">
          <label>Change status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <button onClick={handleStatusSave}>Save</button>
          {saved && <span className="saved-msg">✓ Saved</span>}
        </div>

        <button className="btn-delete" onClick={handleDelete}>Delete Task</button>
      </div>
    </main>
  );
}
