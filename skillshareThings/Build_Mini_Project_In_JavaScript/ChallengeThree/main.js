import { itemsBoughtArr } from "./data.js";
import { calculateTotalCost } from "./function.js";
import { render } from "./render.js";

const rootElement = document.getElementById("root");
const value = calculateTotalCost(itemsBoughtArr);

render(rootElement, `The value is ${value}`);
