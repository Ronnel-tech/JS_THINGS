import { makeFruitArray } from "./Functions.js";
import userData from "./data.js";

const fruits = await makeFruitArray().catch((error) =>
  console.log(error.message),
);

console.log(fruits);
