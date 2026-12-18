import { getExpense } from "./function.js";
import { render } from "./render.js";
import data from "./data.js";

const root = document.getElementById("yes");
const amount = getExpense(data);

render(root, `The value is ${amount}`);
