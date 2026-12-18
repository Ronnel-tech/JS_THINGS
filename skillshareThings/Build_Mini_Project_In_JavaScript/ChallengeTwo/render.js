export function render(root, text) {
  const newVal = document.createElement("div");
  newVal.className = "hi";
  newVal.textContent = text;
  root.appendChild(newVal);
}
