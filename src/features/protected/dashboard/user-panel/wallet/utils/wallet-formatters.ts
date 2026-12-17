export const cell = "px-5 py-5 text-start text-sm";

export const money = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
  });