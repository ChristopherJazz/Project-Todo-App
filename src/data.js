import { createProject } from "./project";

export const projects = [
  createProject("My Project"),
];

export let activeProject = projects[0];

export function setActiveProject(project) {
  activeProject = project;
}

export function getActiveProject() {
  return activeProject;
}