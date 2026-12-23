
// Get HTML Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remainingCount = document.getElementById("remainingCount");
const deleteCompletedBtn = document.getElementById("deleteCompletedBtn");
const filterButtons = document.querySelectorAll(".filter-btn");

// Store Tasks
let tasks = [];
let currentFilter = "all";

// Add New Task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("من فضلك أدخل اسم المهمة!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
}

// Display Tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const content = document.createElement("div");
        content.className = "task-content";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        content.appendChild(checkbox);
        content.appendChild(span);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-task";
        deleteButton.textContent = "حذف";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        li.appendChild(content);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // Update Empty Message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    // Update Remaining Tasks
    const remaining = tasks.filter(task => !task.completed).length;
    remainingCount.textContent = remaining;
}

// Toggle Task Completion
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    renderTasks();
}

// Delete One Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Delete Completed Tasks
function deleteCompletedTasks() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
}

// Filter Tasks
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// Button Events
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

deleteCompletedBtn.addEventListener("click", deleteCompletedTasks);

// Initial Display
renderTasks();
