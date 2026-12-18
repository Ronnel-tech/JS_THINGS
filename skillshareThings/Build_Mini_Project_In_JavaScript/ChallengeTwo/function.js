export function getExpense(arr) {
  const cutOffDate = 2023;

  return arr
    .filter((arrVal) => arrVal.year === cutOffDate && arrVal.amount > 0)
    .reduce((acc, arrVal) => acc + arrVal.amount, 0);
}
