---
sessionId: session-261222-191721-1rgw
---

# Requirements

### Overview & Goals
Make `ChallengeFour` render one property card per entry in `propertyForSaleArr`. Currently `getArrayData` calls `arr.map()` with no callback (throws), `render` is called once with the whole array, and field names in `render.js` don't match `data.js`.

### Scope
**In scope**
- `skillshareThings/Build_Mini_Project_In_JavaScript/ChallengeFour/function.js` — implement `getArrayData` with a real `.map` callback.
- `.../ChallengeFour/main.js` — iterate the mapped array and render each card.
- `.../ChallengeFour/render.js` — fix `image.src` and consume the mapped shape.

**Out of scope**
- Styling (`style.css` is empty; untouched).
- Other challenges.

### Functional Requirements
- Page shows 4 cards (Kensington, Wirral, Brighton, Highlands).
- Each card shows image, location, price with `GBP`, comment, total room size in `m2` (sum of `roomsM2`).
- No console errors on load.

# Technical Design

### Current Implementation
- `function.js`: `return arr.map();` — missing callback → `TypeError`.
- `main.js` line 7: `render(rootElement, getArrayData(propertyForSaleArr))` — passes whole array to a single-object renderer.
- `render.js`: reads `arrayValue.location/price/size/image`; data has `propertyLocation/priceGBP/roomsM2/image`. Also sets `image.className` instead of `image.src`.
- `data.js` entry 2 references `desres.jpg`; disk has `dessert.jpg` (leave data unless user wants it corrected; note in validation).

### Key Decisions
- Keep `.map` in `function.js` as a pure transform (consistent with `ChallengeThree/function.js` using `reduce`), and do DOM iteration with `forEach` in `main.js`.
- `render(root, property)` keeps its single-item signature.

### Proposed Changes
```js
// function.js
export function getArrayData(arr) {
  return arr.map((property) => ({
    location: property.propertyLocation,
    price: property.priceGBP.toLocaleString(),
    comment: property.comment,
    size: property.roomsM2.reduce((total, room) => total + room, 0),
    image: property.image,
  }));
}

// main.js
getArrayData(propertyForSaleArr).forEach((property) => render(rootElement, property));

// render.js (image lines)
image.src = `image/${arrayValue.image}`;
image.alt = arrayValue.location;
```

# Testing

### Validation Approach
Open `ChallengeFour/index.html` in a browser (module script requires an HTTP server, e.g. `npx serve` from the folder) and inspect DOM/console.

### Key Scenarios
- 4 `section.card` elements rendered under `body#root`.
- Text content matches data (e.g. `890,000 GBP`, `62 m2` for Kensington).
- Images load for cottage/hut/shed; the `desres.jpg` entry will 404 unless data is corrected to `dessert.jpg`.

### Edge Cases
- Empty array → no cards, no error.

# Delivery Steps

###   Step 1: Implement getArrayData with a map callback
`getArrayData` returns a new array of display-ready property objects.

- In `ChallengeFour/function.js`, give `arr.map` a callback that returns `{ location, price, comment, size, image }`.
- Derive `size` via `roomsM2.reduce(...)` and format `price` from `priceGBP`.

###   Step 2: Render one card per property
The page shows a card for each property with a working image.

- In `ChallengeFour/main.js`, call `getArrayData(propertyForSaleArr).forEach(p => render(rootElement, p))`.
- In `ChallengeFour/render.js`, replace `image.className` with `image.src = \`image/${arrayValue.image}\`` and add `alt`.
- Verify in the browser: 4 cards, correct text, no console errors.