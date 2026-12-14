const priceFormatter = new Intl.NumberFormat("en-US");
const areaFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

// 500000000 -> 500.000.000 (نفس شكل التصميم)
export function formatPrice(value: number) {
  return priceFormatter.format(value).replace(/,/g, ".");
}

export function formatArea(value: number) {
  return areaFormatter.format(value);
}
