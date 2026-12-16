/** 4623240 -> 4,623,240.00 (banner totals) */
export function formatMoney(value: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** 4500 -> 4,500 (table cells) */
export function formatAmount(value: number) {
  return value.toLocaleString("en-US");
}