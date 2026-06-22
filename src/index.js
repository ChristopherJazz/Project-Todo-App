import "./styles.css";

import { projects, getActiveProject } from "./data";
import { createProject } from "./project";
import { createTask } from "./task";

import { renderProjects } from "./components/renderProjects";
import { renderTasks } from "./components/renderTasks";
import { getActiveProject } from "./data";

const content = document.createElement("div");

content.classList.add("content");

content.innerHTML = `
  <header class="header">
    <h1>To-Do App</h1>
  </header>

  <aside class="sidebar">
    <h2>Projects</h2>

    <ul class="project-list"></ul>

    <button id="add-project-btn">
      + Project
    </button>
  </aside>

  <main class="tasks">
    <h2 class="project-title"></h2>

    <ul class="task-list"></ul>

    <button id="add-task-btn">
      + Task
    </button>
  </main>
`;

document.body.appendChild(content);

// Initial render
renderProjects();
renderTasks();

// Add Project
const addProjectBtn = document.querySelector("#add-project-btn");

addProjectBtn.addEventListener("click", () => {
  const title = prompt("Project name:");

  if (!title) return;

  projects.push(createProject(title));

  renderProjects();
});

// Add Task
const addTaskBtn = document.querySelector("#add-task-btn");

addTaskBtn.addEventListener("click", () => {
  const title = prompt("Task name:");

  if (!title) return;

  getActiveProject().tasks.push(
    createTask(title)
  );

  renderTasks();
});