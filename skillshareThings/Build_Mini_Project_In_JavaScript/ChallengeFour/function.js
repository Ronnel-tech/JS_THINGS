// function.js
export function getArrayData(arr) {
  return arr.map((property) => {
    return {
      location: property.propertyLocation,
      price: property.priceGBP.toLocaleString(),
      comment: property.comment,
      size: property.roomsM2.reduce((total, room) => total + room, 0),
      image: property.image,
    };
  });
}
