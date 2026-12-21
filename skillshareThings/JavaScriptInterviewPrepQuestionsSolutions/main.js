import {
  getExpense,
  convertMilesToKm,
  getStudentAverage,
} from "./Functions.js";
import { render } from "./render.js";
import userData from "./data.js";

// const value = document.getElementById("spending");
const amount = getExpense(userData);

// render(value, `The spending in the year 2023 is ${amount}`);

const distanceTraveledMiles = [267, 345, 234, 190, 299];
console.log(convertMilesToKm(distanceTraveledMiles));

const studentsArr = [
  {
    name: "Mike",
    grade: 75,
  },
  {
    name: "Emma",
    grade: 83,
  },
  {
    name: "Seth",
    grade: 66,
  },
];
console.log(getStudentAverage(studentsArr));
