export function createTaskView() {
  const taskView = document.createElement("main");

  taskView.classList.add("task-view");

  const title = document.createElement("h2");
  title.textContent = "Tasks";

  const addBtn = document.createElement("button");
  addBtn.textContent = "+ Task";

  taskView.append(title, addBtn);

  return taskView;
}