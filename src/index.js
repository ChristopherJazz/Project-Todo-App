import "./styles.css";

const content = document.createElement("div");
content.classList.add("content");

content.innerHTML = `
  <header class="header">
    <h1>To-Do App</h1>
  </header>

  <aside class="sidebar">
    <h2>Projects</h2>
    <button>+ Project</button>
  </aside>

  <main class="tasks">
    <h2>Tasks</h2>
    <button>+ Task</button>
  </main>
`;

document.body.appendChild(content);