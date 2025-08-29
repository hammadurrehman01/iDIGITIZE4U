export function valuesToArray(inputArray) {
  return inputArray?.map((item) => item.value);
}

export function convertToOption(inputArray) {
  return inputArray.map((item) => ({ label: item.name, value: item.id }));
}

export const hexToRGBA = (hex, opacity) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export function stringEndsWithAny(str, possibleEndings) {
  return possibleEndings.some((ending) => str.endsWith(ending));
}

export function applyDiscount(price, percent) {
  const discountAmount = (price * percent) / 100;
  const finalPrice = price - discountAmount;
  return finalPrice;
}
