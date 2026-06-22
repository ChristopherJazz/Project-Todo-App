import { getActiveProject } from "../data";

export function renderTasks() {
  const taskContainer = document.querySelector(".task-list");
  const projectTitle = document.querySelector(".project-title");

  const activeProject = getActiveProject();

  projectTitle.textContent = activeProject.title;

  taskContainer.textContent = "";

  activeProject.tasks.forEach((task) => {
    const taskItem = document.createElement("li");

    taskItem.textContent = task.title;

    taskContainer.appendChild(taskItem);
  });
}