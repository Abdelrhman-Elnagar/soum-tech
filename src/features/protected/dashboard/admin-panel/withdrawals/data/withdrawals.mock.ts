import type { Withdrawal, WithdrawalStatus } from "../types/withdrawal.types";

const TOTAL_ROWS = 100; // 10 pages x 10 rows, like the Figma pagination

/** Same 10 rows as the Figma table (4 completed, 3 pending, 3 rejected). */
const rowsPattern: Array<{
  accountName: string;
  bankName: string;
  status: WithdrawalStatus;
}> = [
  { accountName: "Abdularhman", bankName: "البنك السعودي للاستثمار", status: "completed" },
  { accountName: "omar", bankName: "البنك الأهلي", status: "completed" },
  { accountName: "asmaa", bankName: "البنك الراجحي", status: "completed" },
  { accountName: "mohamed", bankName: "البنك السعودي الفرنسي", status: "completed" },
  { accountName: "Abdularhman", bankName: "البنك العربي الوطني", status: "pending" },
  { accountName: "Abdularhman", bankName: "بنك البلاد", status: "pending" },
  { accountName: "Abdularhman", bankName: "البنك الأهلي", status: "pending" },
  { accountName: "Abdularhman", bankName: "البنك الراجحي", status: "rejected" },
  { accountName: "Abdularhman", bankName: "البنك الأهلي", status: "rejected" },
  { accountName: "Abdularhman", bankName: "البنك الراجحي", status: "rejected" },
];

export const withdrawalsMock: Withdrawal[] = Array.from(
  { length: TOTAL_ROWS },
  (_, i) => ({
    id: String(i + 1),
    ...rowsPattern[i % rowsPattern.length],
    iban: `312-3423-321-${12 + i}`,
    amount: 200,
  }),
);