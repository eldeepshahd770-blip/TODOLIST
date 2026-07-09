let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => createTask(task.text, task.completed));
};

function addTask() {
  let taskText = taskInput.value.trim();

  if (taskText === "") return;

  createTask(taskText, false);
  saveTasks();
  taskInput.value = "";
}

function createTask(text, completed) {
  let li = document.createElement("li");
  li.innerText = text;

  if (completed) {
    li.classList.add("completed");
  }

  // mark as done
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
    saveTasks();
  });

  // delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "X";
  delBtn.onclick = function (e) {
    e.stopPropagation();
    li.remove();
    saveTasks();
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function saveTasks() {
  let tasks = [];
  document.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed"),
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}
