export function calculateTotalCost(itemsArr) {
  return itemsArr.reduce((acc, itemValue) => acc + itemValue.priceUSD, 0);
}
