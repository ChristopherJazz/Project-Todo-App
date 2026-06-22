export function createSidebar() {
  const sidebar = document.createElement("aside");

  sidebar.classList.add("sidebar");

  const title = document.createElement("h2");
  title.textContent = "Projects";

  const addBtn = document.createElement("button");
  addBtn.textContent = "+ Project";

  sidebar.append(title, addBtn);

  return sidebar;
}