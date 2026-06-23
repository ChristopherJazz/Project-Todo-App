import { getActiveProject, projects } from "../data";
import { saveProjects } from "../storage";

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

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    editBtn.addEventListener("click", () => {
      const newTitle = prompt(
        "Edit task name:",
        task.title
      );

      if (!newTitle) return;

      task.title = newTitle;

      saveProjects(projects);

      renderTasks();
    });

    deleteBtn.addEventListener("click", () => {
      const confirmed = confirm(
        `Delete "${task.title}"?`
      );

      if (!confirmed) return;

      activeProject.tasks.splice(index, 1);

      saveProjects(projects);

      renderTasks();
    });

    taskItem.append(
      taskTitle,
      editBtn,
      deleteBtn
    );

    taskContainer.appendChild(taskItem);
  });
}