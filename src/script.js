// Load any previously saved tasks.
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem("practice-tasks") || "[]");
  if (Array.isArray(saved)) tasks = saved;
} catch {
  // If storage is unavailable, start with an empty list.
}

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");

function saveTasks() {
  try {
    localStorage.setItem("practice-tasks", JSON.stringify(tasks));
  } catch {
    document.querySelector("footer").textContent =
      "Browser storage is unavailable. Tasks will not persist after refresh.";
  }
}

// Display tasks and update the counters.
function renderTasks() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.classList.toggle("done", task.completed);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Complete: " + task.name);
    checkbox.addEventListener("change", () => toggleTask(index));

    const name = document.createElement("span");
    name.textContent = task.name;

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", "Delete: " + task.name);
    remove.addEventListener("click", () => deleteTask(index));

    item.append(checkbox, name, remove);
    list.append(item);
  });

  const completed = tasks.filter(task => task.completed).length;
  document.querySelector("#total").textContent = tasks.length;
  document.querySelector("#pending").textContent = tasks.length - completed;
  document.querySelector("#completed").textContent = completed;
  document.querySelector("#empty").hidden = tasks.length > 0;
}

function addTask(name) {
  tasks.push({ name, completed: false });
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  addTask(name);
  input.value = "";
  input.focus();
});

renderTasks();
