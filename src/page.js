import { createHeader } from "./components/header";
import { createSidebar } from "./components/sidebar";
import { createTaskView } from "./components/taskView";

export function initializePage() {
  const content = document.createElement("div");
  content.classList.add("content");

  content.append(
    createHeader(),
    createSidebar(),
    createTaskView()
  );

  document.body.appendChild(content);
}