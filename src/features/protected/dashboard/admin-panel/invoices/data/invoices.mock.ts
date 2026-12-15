import type { Invoice, InvoiceStatus } from "../types/invoice.types";

const TOTAL_ROWS = 100; // 10 pages x 10 rows, like the Figma pagination

/** Same mix as the Figma rows: 5 paid, 2 pending, 3 cancelled. */
const statusPattern: InvoiceStatus[] = [
  "paid",
  "paid",
  "paid",
  "paid",
  "paid",
  "pending",
  "pending",
  "cancelled",
  "cancelled",
  "cancelled",
];

export const invoicesMock: Invoice[] = Array.from(
  { length: TOTAL_ROWS },
  (_, i) => ({
    id: String(i + 1),
    number: `312-3423-${i + 1}`,
    name: "محمد خالد",
    date: "2024-11-13T09:30:00Z",
    amount: 200,
    paymentDate: "2024-11-13T09:30:00Z",
    status: statusPattern[i % statusPattern.length],
    typeLabel: "ايداعات",
  }),
);