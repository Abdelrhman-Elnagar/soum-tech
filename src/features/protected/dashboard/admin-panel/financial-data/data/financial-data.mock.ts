import type {
  FinancialSummary,
  UserFinancials,
} from "../types/financial-data.types";

const TOTAL_USERS = 230; // same count as the Figma "المستخدمين (230)"

export const financialSummaryMock: FinancialSummary = {
  walletsTotal: 4623240,
  pendingInAuctionsTotal: 9361575,
  unprocessedWithdrawalsTotal: 3825822,
};

const accountNames = ["Abdularhman", "omar", "asmaa", "mohamed"];

export const userFinancialsMock: UserFinancials[] = Array.from(
  { length: TOTAL_USERS },
  (_, i) => {
    const accountName = accountNames[i % accountNames.length];

    return {
      id: String(i + 1),
      accountName,
      email: `${accountName.toLowerCase()}${i + 1}@gmail.com`,
      phone: `+9665${String(10000000 + i * 7351).padStart(8, "0")}`,
      balance: 4500,
      pendingAmount: 4500,
      withdrawnAmount: 4500,
    };
  },
);