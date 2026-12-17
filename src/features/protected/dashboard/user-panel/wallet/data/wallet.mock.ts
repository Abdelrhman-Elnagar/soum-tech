import type { Transaction, WalletInvoice, WalletStatus, WalletWithdrawal } from "../types/wallet.types";

export const walletSummaryMock = { available: 120000, held: 120000 };

const many = <T,>(make: (i: number) => T) => Array.from({ length: 35 }, (_, i) => make(i));
const statuses: WalletStatus[] = ["paid", "processing", "cancelled", "paid"];
const banks = ["البنك الأهلي", "البنك الراجحي", "بنك البلاد", "البنك العربي الوطني"];
const date = "12-2-2030 9:30 AM";

export const transactionsMock: Transaction[] = many((i) => ({
  id: `t${i}`,
  date,
  description: `${i % 5 === 1 ? "خصم" : "شحن"} مبلغ 1200 ريال ${i % 5 === 1 ? "من" : "إلى"} المحفظة للمساومة في الصفقة رقم 5847`,
  ...(i % 5 === 1 ? { debit: 200 } : { credit: 200 }),
  balance: 63318.61,
}));

export const walletWithdrawalsMock: WalletWithdrawal[] = many((i) => ({
  id: `w${i}`, accountName: "Abdularhman", bankName: banks[i % 4],
  iban: "SA0380000000608010167519", amount: 200, status: statuses[i % 4],
}));

export const walletInvoicesMock: WalletInvoice[] = many((i) => ({
  id: `i${i}`, number: `312-3423-321-${i + 12}`, date, paidAt: date,
  amount: 200, status: i % 3 === 1 ? "cancelled" : "paid",
}));
