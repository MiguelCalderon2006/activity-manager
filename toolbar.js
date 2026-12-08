// toolbar.js: shared create/delete buttons
function setupToolbar({ nav, container, onChange }) {
  nav.insertAdjacentHTML("beforeend", `
    <a href="task.html" class="btn">Create new task</a>

    <button type="button" data-action="complete">Mark complete</button>

    <button type="button" data-action="delete">Delete task</button>

    <button type="button" class="btn-danger" data-action="confirm" hidden>Confirm</button>
    <button type="button" data-action="cancel" hidden>Cancel</button>
  `);

  const button = (action) => nav.querySelector(`[data-action="${action}"]`);
  const checkboxes = () => [...container.querySelectorAll(".checkbox")];
  const idOf = (cb) => cb.closest("[data-id]").dataset.id;
  let mode = null; // null, "delete" or "complete"

  function setMode(newMode) {
    mode = newMode;
    button("delete").hidden = mode !== null;
    button("complete").hidden = mode !== null;
    button("confirm").hidden = mode === null;
    button("cancel").hidden = mode === null;
  
    button("confirm").textContent =
        mode === "delete" ? "Delete Selected" : "Confirm completed";
    button("confirm").className = mode === "delete" ? "btn-danger" : "";

    checkboxes().forEach((cb) => {
        cb.hidden = mode === null;
        cb.checked = mode === "complete" && Boolean(TaskStore.get(idOf(cb))?.completed)
        cb.setAttribute("aria-label",
            mode == "complete" ? "mark task completed" : "Select task to delete");
    });
  }

  button("delete").addEventListener("click", () => setMode("delete"));
  button("complete").addEventListener("click", () => setMode("complete"));
  button("cancel").addEventListener("click", () => setMode(null));
  button("confirm").addEventListener("click", () => {
  if (mode === "delete") {
      TaskStore.remove(checkboxes().filter((cb) => cb.checked).map(idOf));
    } else {
      checkboxes().forEach((cb) => {
        TaskStore.update(idOf(cb), { completed: cb.checked });
      });
    }
    setMode(null);
    onChange();
  });

  return { isSelecting: () => mode === null };
} 