import type { ExportFormat } from "../../../../../../features/protected/dashboard/shared/types/export.types";
import type { PaginatedResult } from "../../../../../../features/protected/dashboard/shared/types/pagination.types";
import { transactionsMock, walletInvoicesMock, walletSummaryMock, walletWithdrawalsMock } from "../data/wallet.mock";
import type { Bill, WithdrawRequest } from "../types/wallet.types";

// Mock service - سيتم استبداله بالـ Wallet API لاحقًا (نفس الـ signatures).

function paginate<T>(all: T[], page: number): PaginatedResult<T> {
  const pageCount = Math.max(1, Math.ceil(all.length / 10));
  const current = Math.min(Math.max(1, page || 1), pageCount);
  return { items: all.slice((current - 1) * 10, current * 10), page: current, pageCount, total: all.length };
}

export const getWalletSummary = async () => walletSummaryMock;
export const getTransactions = async (page: number) => paginate(transactionsMock, page);
export const getWalletWithdrawals = async (page: number) => paginate(walletWithdrawalsMock, page);
export const getWalletInvoices = async (page: number, query: string) =>
  paginate(walletInvoicesMock.filter((i) => i.number.includes(query)), page);

export async function createTopUpBill(amount: number): Promise<Bill> {
  return { biller: "إيداعات", billerCode: "434", number: "5263255233434", amount };
}

export async function requestWithdrawal(request: WithdrawRequest) {
  console.log("Withdraw request:", request);
  return { success: true };
}

export async function exportWallet(kind: "transactions" | "withdrawals" | "invoices", format: ExportFormat) {
  console.log("Export wallet:", { kind, format });
}
