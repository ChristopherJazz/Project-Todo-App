import {
  projects,
  activeProject,
  setActiveProject,
} from "../data";
import { renderTasks } from "./renderTasks";

export function renderProjects() {
  const projectList = document.querySelector(".project-list");

  projectList.textContent = "";

  projects.forEach((project) => {
    const projectItem = document.createElement("li");

    projectItem.textContent = project.title;

    if (project === activeProject) {
      projectItem.classList.add("active-project");
    }

    projectItem.addEventListener("click", () => {
      setActiveProject(project);

      renderProjects();
      renderTasks();
    });

    projectList.appendChild(projectItem);
  });
}