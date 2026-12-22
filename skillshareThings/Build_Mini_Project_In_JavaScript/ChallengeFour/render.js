export function render(root, arrayValue) {
  const card = document.createElement("section");
  card.className = "card";

  const image = document.createElement("img");
  image.src = `./image/${arrayValue.image}`;
  image.alt = arrayValue.location;

  const cardRight = document.createElement("div");
  cardRight.className = "card-right";

  const location = document.createElement("h2");
  location.textContent = arrayValue.location;

  const price = document.createElement("h3");
  price.textContent = `${arrayValue.price} GBP`;

  const comment = document.createElement("p");
  comment.textContent = arrayValue.comment;

  const size = document.createElement("h3");
  size.textContent = `${arrayValue.size} m2`;

  cardRight.append(location, price, comment, size);
  card.append(image, cardRight);
  root.append(card);
}
