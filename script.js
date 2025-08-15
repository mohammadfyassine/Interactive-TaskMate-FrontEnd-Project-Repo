// Commit: Simplified JavaScript code for Task Manager (Beginner-friendly)

document.addEventListener("DOMContentLoaded", loadTasks);

var taskInput = document.getElementById("taskInput");
var addTaskBtn = document.getElementById("addTaskBtn");
var taskList = document.getElementById("taskList");
var errorMsg = document.getElementById("errorMsg");
var filterBtns = document.querySelectorAll(".filter-btn");

var tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addTaskBtn.addEventListener("click", addTask);

for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
        setFilter(this);
    });
}

function addTask() {
    var text = taskInput.value.trim();
    if (text === "") {
        errorMsg.textContent = "Task cannot be empty!";
        return;
    }
    errorMsg.textContent = "";

    var newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

function renderTasks(filter) {
    if (!filter) filter = "all";
    taskList.innerHTML = "";

    for (var i = 0; i < tasks.length; i++) {
        if (filter === "completed" && !tasks[i].completed) continue;
        if (filter === "pending" && tasks[i].completed) continue;

        var li = document.createElement("li");
        li.className = "task-item";
        if (tasks[i].completed) {
            li.classList.add("completed");
        }

        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tasks[i].completed;
        checkbox.addEventListener("change", (function (id) {
            return function () {
                toggleComplete(id);
            };
        })(tasks[i].id));

        var span = document.createElement("span");
        span.textContent = tasks[i].text;

        var editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.addEventListener("click", (function (id, spanEl) {
            return function () {
                editTask(id, spanEl);
            };
        })(tasks[i].id, span));

        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.addEventListener("click", (function (id) {
            return function () {
                deleteTask(id);
            };
        })(tasks[i].id));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }
}

function toggleComplete(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }
    saveTasks();
    renderTasks(getCurrentFilter());
}

function editTask(id, span) {
    var input = document.createElement("input");
    input.type = "text";
    input.value = span.textContent;

    var saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";
    saveBtn.className = "edit";

    var li = span.parentElement;
    li.replaceChild(input, span);
    li.replaceChild(saveBtn, li.querySelector(".edit"));

    saveBtn.addEventListener("click", function () {
        var newText = input.value.trim();
        if (newText === "") {
            errorMsg.textContent = "Task cannot be empty!";
            return;
        }
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].id === id) {
                tasks[i].text = newText;
                break;
            }
        }
        saveTasks();
        renderTasks(getCurrentFilter());
    });
}

function deleteTask(id) {
    var updatedTasks = [];
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id !== id) {
            updatedTasks.push(tasks[i]);
        }
    }
    tasks = updatedTasks;
    saveTasks();
    renderTasks(getCurrentFilter());
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    renderTasks();
}

function setFilter(btn) {
    for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].classList.remove("active");
    }
    btn.classList.add("active");
    renderTasks(btn.dataset.filter);
}

function getCurrentFilter() {
    var activeBtn = document.querySelector(".filter-btn.active");
    return activeBtn ? activeBtn.dataset.filter : "all";
}
