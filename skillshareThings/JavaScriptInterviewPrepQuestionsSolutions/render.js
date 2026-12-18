export function render(root, newElement) {
  const newVal = document.createElement("div");
  newVal.textContent = newElement;
  root.appendChild(newVal);
}
