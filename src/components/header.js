export function createHeader() {
  const header = document.createElement("header");

  header.classList.add("header");

  header.textContent = "TO-DO APP";

  return header;
}