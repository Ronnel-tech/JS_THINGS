import { getArrayData } from "./function.js";
import { propertyForSaleArr } from "./data.js";
import { render } from "./render.js";

const rootElement = document.getElementById("root");

getArrayData(propertyForSaleArr).forEach((property) => {
  render(rootElement, property);
});
