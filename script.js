const tasks = [
  {
    id: 1,
    title: "Build Product Catalog",
    priority: "high",
    status: "todo",
    dueDate: "10 December 2026",
  },
  {
    id: 2,
    title: "Implement Search Feature",
    priority: "medium",
    status: "todo",
    dueDate: "12 December 2026",
  },
  {
    id: 3,
    title: "Prepare API Documentation",
    priority: "low",
    status: "todo",
    dueDate: "15 December 2026",
  },
  {
    id: 4,
    title: "Develop User Authentication",
    priority: "high",
    status: "doing",
    dueDate: "11 December 2026",
  },
  {
    id: 5,
    title: "Configure Database Schema",
    priority: "medium",
    status: "doing",
    dueDate: "13 December 2026",
  },
  {
    id: 6,
    title: "Initialize Git repository",
    priority: "low",
    status: "done",
    dueDate: "9 December 2026",
  },
];
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
const savedTasks = localStorage.getItem("tasks") || "[]";

tasks.splice(0, tasks.length, ...JSON.parse(savedTasks));

const importButton = document.getElementById("import-tasks");
const searchInput = document.getElementById("task-search");
let searchTerm = "";

importButton.addEventListener("click", function () {
  const sampleTasks = [
    {
      title: "Build Product Catalog",
      priority: "high",
      status: "todo",
      dueDate: "December 20, 2026",
    },
    {
      title: "Implement Search Feature",
      priority: "medium",
      status: "todo",
      dueDate: "December 22, 2026",
    },
    {
      title: "Prepare API Documentation",
      priority: "low",
      status: "todo",
      dueDate: "December 24, 2026",
    },
    {
      title: "Develop User Authentication",
      priority: "high",
      status: "doing",
      dueDate: "December 21, 2026",
    },
    {
      title: "Configure Database Schema",
      priority: "medium",
      status: "doing",
      dueDate: "December 23, 2026",
    },
    {
      title: "Initialize Git Repository",
      priority: "low",
      status: "done",
      dueDate: "December 18, 2026",
    },
  ];

  const importedTasks = sampleTasks.map(function (item, index) {
    return {
      id: Date.now() + index,
      title: item.title,
      priority: item.priority,
      status: item.status,
      dueDate: item.dueDate,
    };
  });

  tasks.push(...importedTasks);
  saveTasks();
  render();
});

function render() {
  const todoList = document.getElementById("todo-list");
  const doingList = document.getElementById("doing-list");
  const doneList = document.getElementById("done-list");

  todoList.innerHTML = "";
  doingList.innerHTML = "";
  doneList.innerHTML = "";

  const filteredTasks = tasks.filter(function (task) {
    return task.title.toLowerCase().includes(searchTerm.toLowerCase());
  });
  filteredTasks.forEach(function (task) {
    const card = document.createElement("article");
    card.className = "task-card";
    card.dataset.id = task.id;
    card.draggable = true;

    const title = document.createElement("h3");
    title.textContent = task.title;
    card.appendChild(title);

    const priority = document.createElement("p");
    priority.className = "priority priority-" + task.priority;
    priority.textContent = task.priority;
    card.appendChild(priority);

    const dueDate = document.createElement("p");
    dueDate.textContent = "Due: " + task.dueDate;
    card.appendChild(dueDate);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    if (task.status !== "todo") {
      const moveLeft = document.createElement("button");
      moveLeft.textContent = "<";
      moveLeft.dataset.action = "left";
      actions.appendChild(moveLeft);
    }

    if (task.status !== "done") {
      const moveRight = document.createElement("button");
      moveRight.textContent = ">";
      moveRight.dataset.action = "right";
      actions.appendChild(moveRight);
    }

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    actions.appendChild(deleteButton);
    card.appendChild(actions);

    if (task.status === "todo") {
      todoList.appendChild(card);
    } else if (task.status === "doing") {
      doingList.appendChild(card);
    } else if (task.status === "done") {
      doneList.appendChild(card);
    }
  });

  document.getElementById("todo-count").textContent = tasks.filter(
    function (task) {
      return task.status === "todo";
    },
  ).length;

  document.getElementById("doing-count").textContent = tasks.filter(
    function (task) {
      return task.status === "doing";
    },
  ).length;

  document.getElementById("done-count").textContent = tasks.filter(
    function (task) {
      return task.status === "done";
    },
  ).length;
}
const taskForm = document.getElementById("task-form");
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = document.getElementById("task-name").value.trim();
  const priority = document.getElementById("priority").value;

  if (title === "") {
    alert("Task name cannot be empty!");
    return;
  }
  const newTask = {
    id: Date.now(),
    title: title,
    priority: priority,
    status: "todo",
    dueDate: "Not set",
  };
  tasks.push(newTask);
  saveTasks();
  render();
  taskForm.reset();
});
render();
searchInput.addEventListener("input", function () {
  searchTerm = searchInput.value;
  render();
});
const board = document.querySelector("main");

board.addEventListener("dragover", function (event) {
  const colomns = event.target.closest("section");

  if (!colomns) {
    return;
  }

  event.preventDefault();
  colomns.classList.add("drag-over");
});

board.addEventListener("dragstart", function (event) {
  const card = event.target.closest(".task-card");

  if (!card) {
    return;
  }
  event.dataTransfer.setData("text/plain", card.dataset.id);
});

board.addEventListener("drop", function (event) {
  const colomns = event.target.closest("section");
  if (!colomns) {
    return;
  }

  event.preventDefault();

  const taskId = Number(event.dataTransfer.getData("text/plain"));
  const task = tasks.find(function (item) {
    return item.id === taskId;
  });
  if (!task) {
    return;
  }

  if (colomns.querySelector("#todo-list")) {
    task.status = "todo";
  } else if (colomns.querySelector("#doing-list")) {
    task.status = "doing";
  } else if (colomns.querySelector("#done-list")) {
    task.status = "done";
  }
  saveTasks();
  colomns.classList.remove("drag-over");
  render();
});

board.addEventListener("dragleave", function (event) {
  const colomns = event.target.closest("section");

  if (!colomns) {
    return;
  }
  colomns.classList.remove("drag-over");
});

board.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }
  const action = button.dataset.action;
  const card = button.closest(".task-card");

  if (!card) {
    return;
  }

  const taskid = Number(card.dataset.id);

  const task = tasks.find(function (item) {
    return item.id === taskid;
  });

  if (!task) {
    return;
  }
  if (action === "right") {
    if (task.status === "todo") {
      task.status = "doing";
    } else if (task.status === "doing") {
      task.status = "done";
    }
  }

  if (action === "delete") {
    const confirmed = confirm("Are you sure you want to delete this task?");

    if (confirmed) {
      const taskIndex = tasks.findIndex(function (item) {
        return item.id === taskid;
      });

      tasks.splice(taskIndex, 1);
    } else {
      return;
    }
  }
  if (action === "left") {
    if (task.status === "done") {
      task.status = "doing";
    } else if (task.status === "doing") {
      task.status = "todo";
    }
  }

  saveTasks();
  render();
});
