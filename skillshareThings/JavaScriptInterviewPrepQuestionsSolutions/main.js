import { getExpense } from "./Functions.js";
import { render } from "./render.js";
import userData from "./data.js";

const value = document.getElementById("spending");
const amount = getExpense(userData);

render(value, `The spending in the year 2023 is ${amount}`);
