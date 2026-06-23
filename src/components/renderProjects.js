import {
  projects,
  getActiveProject,
  setActiveProject,
} from "../data";

import { renderTasks } from "./renderTasks";

export function renderProjects() {
  const projectList = document.querySelector(".project-list");

  projectList.textContent = "";

  projects.forEach((project) => {
    const projectItem = document.createElement("li");

    const projectTitle = document.createElement("span");
    projectTitle.textContent = project.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    // Highlight active project
    if (project === getActiveProject()) {
      projectItem.classList.add("active-project");
    }

    // Select project
    projectItem.addEventListener("click", () => {
      setActiveProject(project);

      renderProjects();
      renderTasks();
    });

    // Delete project
    deleteBtn.addEventListener("click", (event) => {
      event.stopPropagation();

      // Prevent deleting the last project
      if (projects.length === 1) {
        alert("At least one project must exist.");
        return;
      }

      const confirmed = confirm(
        `Delete "${project.title}"?`
      );

      if (!confirmed) return;

      const index = projects.indexOf(project);

      // If deleting active project,
      // switch to another project first
      if (project === getActiveProject()) {
        const newActiveProject =
          projects[index === 0 ? 1 : 0];

        setActiveProject(newActiveProject);
      }

      projects.splice(index, 1);
      

      renderProjects();
      renderTasks();
    });

      editBtn.addEventListener("click", (event) => {
      event.stopPropagation();

      const newTitle = prompt(
      "Edit project name:",
      project.title
  );

      if (!newTitle) return;

      project.title = newTitle;

      renderProjects();
      renderTasks();
});

    projectItem.append(projectTitle, editBtn, deleteBtn);

    projectList.appendChild(projectItem);
  });
}