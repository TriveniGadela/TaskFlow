let tasks = [];
let nextId = 1;

module.exports = {
  getAll: () => tasks,
  getById: (id) => tasks.find((t) => t.id === id),
  create: ({ title, description = "", status = "todo" }) => {
    const task = { id: nextId++, title, description, status, createdAt: new Date().toISOString() };
    tasks.push(task);
    return task;
  },
  update: (id, fields) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return null;
    Object.assign(task, fields);
    return task;
  },
  remove: (id) => {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    tasks.splice(idx, 1);
    return true;
  },
};
