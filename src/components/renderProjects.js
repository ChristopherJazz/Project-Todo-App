import projects from "../data";

export function renderProjects() {
  const projectList = document.querySelector(".project-list");

  projectList.textContent = "";

  projects.forEach((project) => {
    const projectItem = document.createElement("li");

    projectItem.textContent = project.title;

    projectList.appendChild(projectItem);
  });
}