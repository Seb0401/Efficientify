let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = document.getElementById("taskInput").value;
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!text) return;

  tasks.push({
    text,
    priority,
    dueDate,
    status: "pending",
    createdAt: new Date().toLocaleDateString()
  });

  document.getElementById("taskInput").value = "";
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks
    .filter(task => {
      if (filter === "pending") return task.status !== "completed";
      if (filter === "completed") return task.status === "completed";
      return true;
    })
    .forEach((task, index) => {

      const li = document.createElement("li");

      li.className = `
        ${task.priority === "Alta" ? "high" : ""}
        ${task.priority === "Media" ? "medium" : ""}
        ${task.priority === "Baja" ? "low" : ""}
        ${task.status === "completed" ? "completed" : ""}
      `;

      li.innerHTML = `
        <strong>${task.text}</strong><br>
        Estado: ${task.status}<br>
        Prioridad: ${task.priority}<br>
        Creado: ${task.createdAt}<br>
        Vence: ${task.dueDate || "—"}<br>

        <button onclick="changeStatus(${index})">Cambiar estado</button>
        <button onclick="editTask(${index})">Editar</button>
        <button onclick="deleteTask(${index})">Eliminar</button>
      `;

      list.appendChild(li);
    });
}

function changeStatus(index) {
  const states = ["pending", "in-progress", "completed"];
  let current = states.indexOf(tasks[index].status);
  tasks[index].status = states[(current + 1) % states.length];

  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Editar tarea:", tasks[index].text);
  if (newText) tasks[index].text = newText;

  saveTasks();
  renderTasks();
}

function setFilter(f) {
  filter = f;
  renderTasks();
}

renderTasks();