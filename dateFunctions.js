function displayDate(value) {
  if (!value) return "";

  return new Date(value + "T00:00:00")
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    })
    .replace("Sep", "Sept")
    .replace(",", "");
}

function createDueDate(task) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "task-due";
  button.textContent = displayDate(task.dueDate) || "Add date";

  button.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "date";
    input.className = "task-due";
    input.value = task.dueDate || "";
    input.setAttribute("aria-label", "Due date for " + task.name);

    input.addEventListener("blur", () => {
      task.dueDate = input.value;
      TaskStore.update(task.id, { dueDate: task.dueDate });
      input.replaceWith(createDueDate(task));
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") input.blur();
    });

    button.replaceWith(input);
    input.focus();
  });

  return button;
}