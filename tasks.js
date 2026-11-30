// Shared data layer. Uses localStorage so all three pages see the same tasks.
// Swap these functions for fetch() calls if you add a backend.
const TaskStore = {
  KEY: "tasks",

  all() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch (e) {
      return [];
    }
  },

  save(tasks) {
    localStorage.setItem(this.KEY, JSON.stringify(tasks));
  },

  get(id) {
    return this.all().find((t) => t.id === id);
  },

  create(task) {
    const tasks = this.all();
    const newTask = { id: String(Date.now()), name: "", group: "", description: "", dueDate: "", ...task };
    tasks.push(newTask);
    this.save(tasks);
    return newTask;
  },

  update(id, changes) {
    this.save(this.all().map((t) => (t.id === id ? { ...t, ...changes } : t)));
  },

  remove(ids) {
    this.save(this.all().filter((t) => !ids.includes(t.id)));
  },
};
