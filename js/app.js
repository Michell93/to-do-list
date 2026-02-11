const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const taskCounter = document.getElementById("taskCounter");
const progressBar = document.getElementById("progressBar");

document.addEventListener("DOMContentLoaded", loadTasks);

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    const task = { text: taskText, done: false };
    addTask(task);
    saveTask(task);
    taskInput.value = "";
    updateUI();
  }
});

function addTask(task) {
  const li = document.createElement("li");
  if (task.done) li.classList.add("done");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.onchange = () => {
    task.done = checkbox.checked;
    li.classList.toggle("done", task.done);
    updateTask(task);
    updateUI();
  };

  const span = document.createElement("span");
  span.textContent = task.text;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "🗑️";
  removeBtn.onclick = () => {
    li.remove();
    removeTask(task.text);
    updateUI();
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(removeBtn);
  taskList.appendChild(li);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t.text !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTask(updatedTask) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map((t) => (t.text === updatedTask.text ? updatedTask : t));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => addTask(task));
  updateUI();
}

clearCompletedBtn.addEventListener("click", () => {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => !t.done);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskList.innerHTML = "";
  tasks.forEach((task) => addTask(task));
  updateUI();
});

function updateUI() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const pending = tasks.filter((t) => !t.done).length;
  const total = tasks.length;
  taskCounter.textContent = `${pending} tarefa${pending !== 1 ? "s" : ""} restante${pending !== 1 ? "s" : ""}`;

  // Atualiza barra de progresso
  const completed = total - pending;
  const percent = total > 0 ? (completed / total) * 100 : 0;
  progressBar.style.width = `${percent}%`;
}
