import { useNavigate } from "react-router-dom";

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const navigate = useNavigate();

  async function handleStatus(e) {
    await onStatusChange(task.id, e.target.value);
  }

  async function handleDelete() {
    await onDelete(task.id);
  }

  return (
    <div className="card">
      <div
        className="card-title"
        onClick={() => navigate(`/tasks/${task.id}`)}
        style={{ cursor: "pointer" }}
      >
        {task.title}
      </div>
      {task.description && <div className="card-desc">{task.description}</div>}
      <div className="card-meta">
        Created {new Date(task.createdAt).toLocaleDateString()}
      </div>
      <div className="card-actions">
        <select value={task.status} onChange={handleStatus}>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button className="btn-delete" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}
