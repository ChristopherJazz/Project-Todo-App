import { getActiveProject } from "../data";

export function renderTasks() {
  const taskContainer = document.querySelector(".task-list");
  const projectTitle = document.querySelector(".project-title");

  const activeProject = getActiveProject();

  projectTitle.textContent = activeProject.title;

  taskContainer.textContent = "";

  activeProject.tasks.forEach((task, index) => {
    const taskItem = document.createElement("li");

    const taskTitle = document.createElement("span");
    taskTitle.textContent = task.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      activeProject.tasks.splice(index, 1);
      renderTasks();
    });

    taskItem.append(taskTitle, deleteBtn);

    taskContainer.appendChild(taskItem);
  });
}