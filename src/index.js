import "./styles.css";
import { renderProjects } from "./components/renderProjects";

const content = document.createElement("div");

content.classList.add("content");

content.innerHTML = `
  <header class="header">
    <h1>To-Do App</h1>
  </header>

  <aside class="sidebar">
    <h2>Projects</h2>
    <ul class="project-list"></ul>
    <button id="add-project-btn">+ Project</button>
  </aside>

  <main class="tasks">
    <h2>Tasks</h2>
  </main>
`;

document.body.appendChild(content);

renderProjects();