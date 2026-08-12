import TaskCard from "./TaskCard";

const LABELS = { todo: "To Do", "in-progress": "In Progress", done: "Done" };

export default function TaskColumn({ status, tasks, onStatusChange, onDelete }) {
  return (
    <div className="column" id={`col-${status}`}>
      <h2>{LABELS[status]}</h2>
      <div className="cards">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
