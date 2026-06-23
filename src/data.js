import { createProject } from "./project";
import { loadProjects } from "./storage";

const storedProjects = loadProjects();

export const projects =
  storedProjects || [
    createProject("My Project"),
  ];

export let activeProject = projects[0];

export function setActiveProject(project) {
  activeProject = project;
}

export function getActiveProject() {
  return activeProject;
}