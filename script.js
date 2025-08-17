const addBtn = document.getElementById("addTask");
const taskText = document.getElementById("taskText");
const taskDateTime = document.getElementById("taskDateTime");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");
const filter = document.getElementById("filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";

  let searchVal = searchTask.value.toLowerCase();
  let filterVal = filter.value;

  tasks.forEach((task, index) => {
    let matchesSearch = task.text.toLowerCase().includes(searchVal);
    let matchesFilter =
      filterVal === "all" ||
      (filterVal === "completed" && task.completed) ||
      (filterVal === "pending" && !task.completed);

    if (matchesSearch && matchesFilter) {
      const li = document.createElement("li");
      li.className = "task";
      if (task.completed) li.classList.add("completed");

      const taskInfo = document.createElement("div");
      taskInfo.className = "task-info";

      const textSpan = document.createElement("span");
      textSpan.className = "task-text";
      textSpan.textContent = task.text;

      // Inline Edit (double click)
      textSpan.ondblclick = () => {
        const input = document.createElement("input");
        input.type = "text";
        input.value = task.text;
        input.onblur = () => {
          task.text = input.value;
          saveTasks();
          renderTasks();
        };
        taskInfo.replaceChild(input, textSpan);
        input.focus();
      };

      const dateSpan = document.createElement("span");
      dateSpan.className = "task-date";
      dateSpan.textContent = task.date ? `⏰ ${new Date(task.date).toLocaleString()} `: "";

      taskInfo.appendChild(textSpan);
      taskInfo.appendChild(dateSpan);

      const buttons = document.createElement("div");
      buttons.className = "task-buttons";

      // Complete
      const completeBtn = document.createElement("button");
      completeBtn.textContent = "✔";
      completeBtn.className = "complete";
      completeBtn.onclick = () => {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
      };

      // Edit
      const editBtn = document.createElement("button");
      editBtn.textContent = "✏";
      editBtn.className = "edit";
      editBtn.onclick = () => {
        const newTask = prompt("Edit task:", task.text);
        if (newTask) {
          task.text = newTask;
          saveTasks();
          renderTasks();
        }
      };

      // Delete
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑";
      deleteBtn.className = "delete";
      deleteBtn.onclick = () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      };

      buttons.appendChild(completeBtn);
      buttons.appendChild(editBtn);
      buttons.appendChild(deleteBtn);

      li.appendChild(taskInfo);
      li.appendChild(buttons);
      taskList.appendChild(li);
    }
  });
}

// Add Task
addBtn.addEventListener("click", () => {
  if (taskText.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    text: taskText.value,
    date: taskDateTime.value,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskText.value = "";
  taskDateTime.value = "";
});

// Search & Filter
searchTask.addEventListener("input", renderTasks);
filter.addEventListener("change", renderTasks);

// Initial render
renderTasks();