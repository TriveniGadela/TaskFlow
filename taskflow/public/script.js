const API = "http://localhost:5000/api/tasks";

// ── Fetch & render all tasks ──────────────────────────────────────────────────
async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();
  renderBoard(tasks);
}

function renderBoard(tasks) {
  ["todo", "in-progress", "done"].forEach((s) => {
    document.getElementById(`cards-${s}`).innerHTML = "";
  });
  tasks.forEach(renderCard);
}

function renderCard(task) {
  const container = document.getElementById(`cards-${task.status}`);
  if (!container) return;

  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = task.id;

  const date = new Date(task.createdAt).toLocaleDateString();

  card.innerHTML = `
    <div class="card-title">${escHtml(task.title)}</div>
    ${task.description ? `<div class="card-desc">${escHtml(task.description)}</div>` : ""}
    <div class="card-meta">Created ${date}</div>
    <div class="card-actions">
      <select data-id="${task.id}">
        <option value="todo"        ${task.status === "todo"        ? "selected" : ""}>To Do</option>
        <option value="in-progress" ${task.status === "in-progress" ? "selected" : ""}>In Progress</option>
        <option value="done"        ${task.status === "done"        ? "selected" : ""}>Done</option>
      </select>
      <button class="btn-delete" data-id="${task.id}">Delete</button>
    </div>
  `;

  // Status change
  card.querySelector("select").addEventListener("change", async (e) => {
    await fetch(`${API}/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: e.target.value }),
    });
    loadTasks();
  });

  // Delete
  card.querySelector(".btn-delete").addEventListener("click", async () => {
    await fetch(`${API}/${task.id}`, { method: "DELETE" });
    loadTasks();
  });

  container.appendChild(card);
}

// ── Form submit ───────────────────────────────────────────────────────────────
document.getElementById("task-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("form-error");
  errEl.textContent = "";

  const title       = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const status      = document.getElementById("status").value;

  if (!title) { errEl.textContent = "Title is required."; return; }

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, status }),
  });

  if (!res.ok) {
    const data = await res.json();
    errEl.textContent = data.error || "Failed to create task.";
    return;
  }

  e.target.reset();
  loadTasks();
});

// ── Helpers ───────────────────────────────────────────────────────────────────
function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

// ── Init ──────────────────────────────────────────────────────────────────────
loadTasks();
