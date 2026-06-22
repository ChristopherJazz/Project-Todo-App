import {
  projects,
  activeProject,
  setActiveProject,
} from "../data";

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
    });

    projectList.appendChild(projectItem);
  });
}