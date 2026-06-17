// ---------- State ----------
// Each todo is an object: { id, text, completed }
let todos = [];
let currentFilter = "all"; // "all" | "active" | "completed"

// ---------- DOM references ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const filtersContainer = document.getElementById("filters");
const itemsLeftLabel = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");

// ---------- Helpers ----------
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function getVisibleTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

// ---------- Rendering ----------
// Rebuilds the <ul> from scratch based on current state + filter.
// Simple and predictable for a learning project; for larger apps
// you'd diff instead of re-rendering everything.
function render() {
  list.innerHTML = "";

  const visibleTodos = getVisibleTodos();

  visibleTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = todo.id;
    if (todo.completed) {
      li.classList.add("is-completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-item__checkbox";
    checkbox.checked = todo.completed;

    const span = document.createElement("span");
    span.className = "todo-item__text";
    span.textContent = todo.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "todo-item__delete";
    deleteBtn.setAttribute("aria-label", "Delete task");
    deleteBtn.textContent = "✕";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });

  // Empty state toggle
  emptyState.classList.toggle("is-hidden", todos.length > 0);

  // Items left count (only counts active/incomplete tasks)
  const activeCount = todos.filter((todo) => !todo.completed).length;
  itemsLeftLabel.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;
}

// ---------- Event handlers ----------

// Add a new todo
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const text = input.value.trim();
  if (text === "") return; // ignore empty submissions

  todos.push({
    id: generateId(),
    text,
    completed: false,
  });

  input.value = "";
  input.focus();
  render();
});

// Toggle complete / delete — handled with one listener on the parent list
// (event delegation), so we don't need to attach listeners to every item.
list.addEventListener("click", (event) => {
  const li = event.target.closest(".todo-item");
  if (!li) return;

  const id = li.dataset.id;

  if (event.target.classList.contains("todo-item__checkbox")) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = event.target.checked;
      render();
    }
  }

  if (event.target.classList.contains("todo-item__delete")) {
    todos = todos.filter((t) => t.id !== id);
    render();
  }
});

// Filter buttons (All / Active / Completed)
filtersContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".filters__button");
  if (!button) return;

  currentFilter = button.dataset.filter;

  // Update active styling on buttons
  document
    .querySelectorAll(".filters__button")
    .forEach((btn) => btn.classList.remove("is-active"));
  button.classList.add("is-active");

  render();
});

// Clear all completed todos
clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  render();
});

// ---------- Initial render ----------
render();
