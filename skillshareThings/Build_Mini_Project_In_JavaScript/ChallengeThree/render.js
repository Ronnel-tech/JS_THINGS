export function render(root, text) {
  const val = document.createElement("p");
  val.className = "value";
  val.textContent = text;
  root.appendChild(val);
}
